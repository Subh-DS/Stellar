/**
 * Metadata API Route
 * 
 * Provides:
 * - System health check
 * - Database stats
 * - API info
 * 
 * Useful for debugging and monitoring
 */

import { NextRequest, NextResponse } from 'next/server';
import { getStats, seedDatabase, clearAllData } from '@/lib/db/store';

// ============================================
// GET /api/metadata
// ============================================

/**
 * Get API metadata and stats
 */
export async function GET() {
  const stats = getStats();
  
  return NextResponse.json({
    success: true,
    api: {
      name: 'Stellar Escrow Backend',
      version: '1.0.0',
      description: 'Non-custodial backend for freelance escrow platform'
    },
    health: {
      status: 'healthy',
      timestamp: new Date().toISOString()
    },
    database: {
      type: 'in-memory',
      jobs: stats.jobs,
      submissions: stats.submissions
    },
    features: {
      custodial: false,
      signsTransactions: false,
      holdsFunds: false,
      storesPrivateKeys: false
    },
    endpoints: [
      { method: 'GET', path: '/api/jobs', description: 'Get all jobs' },
      { method: 'POST', path: '/api/jobs', description: 'Create a job' },
      { method: 'GET', path: '/api/jobs/:id', description: 'Get job by ID' },
      { method: 'PATCH', path: '/api/jobs/:id', description: 'Update job' },
      { method: 'DELETE', path: '/api/jobs/:id', description: 'Delete job' },
      { method: 'GET', path: '/api/submit-work', description: 'Get submissions' },
      { method: 'POST', path: '/api/submit-work', description: 'Submit work' },
      { method: 'GET', path: '/api/metadata', description: 'API info' },
      { method: 'POST', path: '/api/metadata', description: 'Admin actions' }
    ]
  });
}

// ============================================
// POST /api/metadata
// ============================================

/**
 * Admin actions (for development)
 * 
 * Body:
 * - action: 'seed' | 'clear'
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    switch (body.action) {
      case 'seed':
        seedDatabase();
        return NextResponse.json({
          success: true,
          message: 'Database seeded with sample data'
        });
        
      case 'clear':
        clearAllData();
        return NextResponse.json({
          success: true,
          message: 'Database cleared'
        });
        
      default:
        return NextResponse.json(
          { success: false, error: 'Unknown action. Use "seed" or "clear"' },
          { status: 400 }
        );
    }
    
  } catch (error) {
    console.error('[API] Error in metadata action:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to perform action' },
      { status: 500 }
    );
  }
}
