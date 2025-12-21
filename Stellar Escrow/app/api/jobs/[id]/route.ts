/**
 * Single Job API Route
 * 
 * Handles:
 * - GET /api/jobs/:id - Get job by ID with on-chain status
 * - PATCH /api/jobs/:id - Update job metadata
 * - DELETE /api/jobs/:id - Delete job metadata
 * 
 * This combines backend metadata with mock on-chain state
 */

import { NextRequest, NextResponse } from 'next/server';
import { getJobById, updateJob, deleteJob, getSubmissionsByJob } from '@/lib/db/store';
import { JobStatus } from '@/lib/soroban';

// Helper function to get time remaining
function getTimeRemaining(deadline: string) {
  const diff = new Date(deadline).getTime() - Date.now();
  
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, text: 'Expired' };
  }
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  
  let text = '';
  if (days > 0) text = `${days}d ${hours}h left`;
  else if (hours > 0) text = `${hours}h ${minutes}m left`;
  else text = `${minutes}m left`;
  
  return { expired: false, days, hours, minutes, text };
}

// Helper function to get status description
function getStatusDescription(status: string): string {
  const descriptions: Record<string, string> = {
    'CREATED': 'Job created, awaiting funding',
    'FUNDED': 'Escrow funded, waiting for freelancer',
    'ACTIVE': 'Freelancer working on job',
    'SUBMITTED': 'Work submitted, pending approval',
    'COMPLETED': 'Job completed, payment released',
    'REFUNDED': 'Job cancelled, funds refunded',
    'DISPUTED': 'Job in dispute'
  };
  return descriptions[status] || 'Unknown status';
}

// ============================================
// GET /api/jobs/:id
// ============================================

/**
 * Get a single job by ID
 * Returns combined metadata + mock on-chain status
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // Get job from database
    const job = getJobById(id);
    
    if (!job) {
      return NextResponse.json(
        { success: false, error: 'Job not found' },
        { status: 404 }
      );
    }
    
    // Get work submissions for this job
    const submissions = getSubmissionsByJob(id);
    
    // Mock on-chain status based on job state
    let status = JobStatus.CREATED;
    if (submissions.length > 0) {
      status = JobStatus.SUBMITTED;
    } else if (job.freelancerAddress) {
      status = JobStatus.ACTIVE;
    } else {
      status = JobStatus.FUNDED;
    }
    
    // Calculate deadline info
    const timeRemaining = getTimeRemaining(job.deadline);
    
    // Combine data for response
    const response = {
      ...job,
      status,
      statusDescription: getStatusDescription(status),
      timeRemaining,
      submissions: submissions.map(sub => ({
        id: sub.id,
        workLink: sub.workLink,
        description: sub.description,
        submittedAt: sub.submittedAt
      })),
      onChain: {
        escrowFunded: true,
        escrowAmount: job.amountUSDC,
        platformFee: job.amountUSDC * 0.05
      }
    };
    
    return NextResponse.json({
      success: true,
      data: response
    });
    
  } catch (error) {
    console.error('[API] Error fetching job:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch job' },
      { status: 500 }
    );
  }
}

// ============================================
// PATCH /api/jobs/:id
// ============================================

/**
 * Update job metadata
 * Only allows updating non-critical fields
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    // Get existing job
    const existing = getJobById(id);
    if (!existing) {
      return NextResponse.json(
        { success: false, error: 'Job not found' },
        { status: 404 }
      );
    }
    
    // Only allow updating certain fields (not id, clientAddress)
    const allowedFields = ['title', 'description', 'freelancerAddress'];
    const updates: Record<string, unknown> = {};
    
    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updates[field] = body[field];
      }
    }
    
    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, error: 'No valid fields to update' },
        { status: 400 }
      );
    }
    
    // Update the job
    const updated = updateJob(id, updates);
    
    return NextResponse.json({
      success: true,
      message: 'Job updated successfully',
      data: updated
    });
    
  } catch (error) {
    console.error('[API] Error updating job:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update job' },
      { status: 500 }
    );
  }
}

// ============================================
// DELETE /api/jobs/:id
// ============================================

/**
 * Delete job metadata
 * Note: This only deletes backend metadata, not on-chain state
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const deleted = deleteJob(id);
    
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: 'Job not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: 'Job deleted successfully'
    });
    
  } catch (error) {
    console.error('[API] Error deleting job:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete job' },
      { status: 500 }
    );
  }
}
