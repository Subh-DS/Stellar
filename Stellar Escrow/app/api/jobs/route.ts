/**
 * Jobs API Route
 * 
 * Handles:
 * - GET /api/jobs - Get all jobs
 * - POST /api/jobs - Create a new job
 * 
 * This is NON-CUSTODIAL:
 * - Only stores metadata
 * - Never handles funds
 * - Never signs transactions
 */

import { NextRequest, NextResponse } from 'next/server';
import { 
  createJob, 
  getAllJobs, 
  getJobsByClient, 
  getJobsByFreelancer,
  seedDatabase,
  getStats
} from '@/lib/db/store';

// ============================================
// GET /api/jobs
// ============================================

/**
 * Get all jobs or filter by client/freelancer
 * 
 * Query params:
 * - client: Filter by client address
 * - freelancer: Filter by freelancer address
 * - seed: If "true", seed sample data
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const clientAddress = searchParams.get('client');
    const freelancerAddress = searchParams.get('freelancer');
    const shouldSeed = searchParams.get('seed');
    
    // Seed database if requested (for testing)
    if (shouldSeed === 'true') {
      seedDatabase();
    }
    
    let jobs;
    
    // Filter by client address
    if (clientAddress) {
      jobs = getJobsByClient(clientAddress);
    }
    // Filter by freelancer address
    else if (freelancerAddress) {
      jobs = getJobsByFreelancer(freelancerAddress);
    }
    // Get all jobs
    else {
      jobs = getAllJobs();
    }
    
    // Return success response
    return NextResponse.json({
      success: true,
      count: jobs.length,
      data: jobs,
      stats: getStats()
    });
    
  } catch (error) {
    console.error('[API] Error fetching jobs:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch jobs' },
      { status: 500 }
    );
  }
}

// ============================================
// POST /api/jobs
// ============================================

/**
 * Create a new job
 * 
 * Required body:
 * - id: Unique job ID
 * - title: Job title
 * - description: Job description
 * - amountUSDC: Payment amount
 * - deadline: ISO date string
 * - clientAddress: Client's wallet address
 */
export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['id', 'title', 'description', 'amountUSDC', 'deadline', 'clientAddress'];
    const missingFields = requiredFields.filter(field => !body[field]);
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: `Missing required fields: ${missingFields.join(', ')}` 
        },
        { status: 400 }
      );
    }
    
    // Validate amount is a positive number
    if (typeof body.amountUSDC !== 'number' || body.amountUSDC <= 0) {
      return NextResponse.json(
        { success: false, error: 'amountUSDC must be a positive number' },
        { status: 400 }
      );
    }
    
    // Validate deadline is a valid date
    const deadline = new Date(body.deadline);
    if (isNaN(deadline.getTime())) {
      return NextResponse.json(
        { success: false, error: 'deadline must be a valid ISO date string' },
        { status: 400 }
      );
    }
    
    // Create the job
    const newJob = createJob({
      id: body.id,
      title: body.title,
      description: body.description,
      amountUSDC: body.amountUSDC,
      deadline: body.deadline,
      clientAddress: body.clientAddress,
      freelancerAddress: body.freelancerAddress || undefined
    });
    
    console.log(`[API] Job created: ${newJob.id}`);
    
    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Job created successfully',
      data: newJob
    }, { status: 201 });
    
  } catch (error) {
    console.error('[API] Error creating job:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create job' },
      { status: 500 }
    );
  }
}
