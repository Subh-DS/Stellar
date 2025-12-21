/**
 * Submit Work API Route
 * 
 * Handles:
 * - POST /api/submit-work - Submit work for a job
 * - GET /api/submit-work - Get submissions by wallet
 * 
 * This stores work submission metadata only.
 * Actual work verification and payment happens on-chain.
 */

import { NextRequest, NextResponse } from 'next/server';
import { submitWork, getSubmissionsByJob, getSubmissionsByWallet, getJobById } from '@/lib/db/store';

// ============================================
// GET /api/submit-work
// ============================================

/**
 * Get work submissions
 * 
 * Query params:
 * - jobId: Get submissions for a specific job
 * - wallet: Get submissions by wallet address
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const jobId = searchParams.get('jobId');
    const wallet = searchParams.get('wallet');
    
    let submissions;
    
    if (jobId) {
      submissions = getSubmissionsByJob(jobId);
    } else if (wallet) {
      submissions = getSubmissionsByWallet(wallet);
    } else {
      return NextResponse.json(
        { success: false, error: 'Please provide jobId or wallet parameter' },
        { status: 400 }
      );
    }
    
    return NextResponse.json({
      success: true,
      count: submissions.length,
      data: submissions
    });
    
  } catch (error) {
    console.error('[API] Error fetching submissions:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch submissions' },
      { status: 500 }
    );
  }
}

// ============================================
// POST /api/submit-work
// ============================================

/**
 * Submit work for a job
 * 
 * Required body:
 * - jobId: The job ID
 * - walletAddress: Freelancer's wallet
 * - workLink: Link to the work (URL or IPFS hash)
 * - description: Description of work completed (optional)
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.jobId) {
      return NextResponse.json(
        { success: false, error: 'jobId is required' },
        { status: 400 }
      );
    }
    
    if (!body.walletAddress) {
      return NextResponse.json(
        { success: false, error: 'walletAddress is required' },
        { status: 400 }
      );
    }
    
    if (!body.workLink) {
      return NextResponse.json(
        { success: false, error: 'workLink is required' },
        { status: 400 }
      );
    }
    
    // Validate work link format (basic URL or IPFS check)
    const isValidLink = 
      body.workLink.startsWith('http://') || 
      body.workLink.startsWith('https://') || 
      body.workLink.startsWith('ipfs://') ||
      body.workLink.startsWith('Qm'); // IPFS hash
    
    if (!isValidLink) {
      return NextResponse.json(
        { success: false, error: 'workLink must be a valid URL or IPFS hash' },
        { status: 400 }
      );
    }
    
    // Check if job exists (optional - for better UX)
    const job = getJobById(body.jobId);
    if (!job) {
      // Still allow submission even if job not in backend DB
      // because job might only exist on-chain
      console.warn(`[API] Job ${body.jobId} not found in backend DB`);
    }
    
    // Create the submission
    const submission = submitWork({
      jobId: body.jobId,
      walletAddress: body.walletAddress,
      workLink: body.workLink,
      description: body.description || ''
    });
    
    console.log(`[API] Work submitted: ${submission.id} for job ${body.jobId}`);
    
    return NextResponse.json({
      success: true,
      message: 'Work submitted successfully',
      data: submission
    }, { status: 201 });
    
  } catch (error) {
    console.error('[API] Error submitting work:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit work' },
      { status: 500 }
    );
  }
}
