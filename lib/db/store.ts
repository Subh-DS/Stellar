/**
 * In-Memory Database Store
 * 
 * This is a simple in-memory database for storing job metadata.
 * Perfect for hackathons and MVPs - data resets when server restarts.
 * 
 * IMPORTANT: This is NON-CUSTODIAL
 * - No private keys stored
 * - No funds held
 * - Just metadata for better UX
 * 
 * For production, replace with PostgreSQL or MongoDB.
 */

// ============================================
// TYPE DEFINITIONS
// ============================================

/**
 * Job metadata stored in the backend
 * Note: Actual escrow state lives on-chain in Soroban
 */
export interface JobMetadata {
  id: string;                    // Unique job ID
  title: string;                 // Job title
  description: string;           // Job description
  amountUSDC: number;            // Payment amount
  deadline: string;              // ISO date string
  clientAddress: string;         // Client's wallet address
  freelancerAddress?: string;    // Freelancer's wallet (if assigned)
  createdAt: string;             // When job was created
  updatedAt: string;             // Last update time
}

/**
 * Work submission metadata
 * The actual work verification happens on-chain
 */
export interface WorkSubmission {
  id: string;                    // Submission ID
  jobId: string;                 // Associated job
  walletAddress: string;         // Who submitted
  workLink: string;              // Link to work (URL/IPFS)
  description: string;           // Description of work done
  submittedAt: string;           // Submission timestamp
}

// ============================================
// IN-MEMORY STORAGE
// ============================================

// Jobs database (Map for O(1) lookup)
const jobsDB: Map<string, JobMetadata> = new Map();

// Work submissions database
const submissionsDB: Map<string, WorkSubmission[]> = new Map();

// ============================================
// JOB FUNCTIONS
// ============================================

/**
 * Create a new job in the database
 * @param job - Job metadata to store
 * @returns The created job
 */
export function createJob(job: Omit<JobMetadata, 'createdAt' | 'updatedAt'>): JobMetadata {
  const now = new Date().toISOString();
  
  const newJob: JobMetadata = {
    ...job,
    createdAt: now,
    updatedAt: now
  };
  
  jobsDB.set(job.id, newJob);
  console.log(`[DB] Job created: ${job.id}`);
  
  return newJob;
}

/**
 * Get all jobs from the database
 * @returns Array of all jobs
 */
export function getAllJobs(): JobMetadata[] {
  return Array.from(jobsDB.values());
}

/**
 * Get a single job by ID
 * @param id - Job ID
 * @returns Job or null if not found
 */
export function getJobById(id: string): JobMetadata | null {
  return jobsDB.get(id) || null;
}

/**
 * Update a job in the database
 * @param id - Job ID
 * @param updates - Fields to update
 * @returns Updated job or null
 */
export function updateJob(id: string, updates: Partial<JobMetadata>): JobMetadata | null {
  const existing = jobsDB.get(id);
  if (!existing) return null;
  
  const updated: JobMetadata = {
    ...existing,
    ...updates,
    updatedAt: new Date().toISOString()
  };
  
  jobsDB.set(id, updated);
  console.log(`[DB] Job updated: ${id}`);
  
  return updated;
}

/**
 * Delete a job from the database
 * @param id - Job ID
 * @returns true if deleted, false if not found
 */
export function deleteJob(id: string): boolean {
  const deleted = jobsDB.delete(id);
  if (deleted) console.log(`[DB] Job deleted: ${id}`);
  return deleted;
}

/**
 * Get jobs by client address
 * @param clientAddress - Client's wallet address
 * @returns Array of jobs posted by this client
 */
export function getJobsByClient(clientAddress: string): JobMetadata[] {
  return Array.from(jobsDB.values())
    .filter(job => job.clientAddress === clientAddress);
}

/**
 * Get jobs by freelancer address
 * @param freelancerAddress - Freelancer's wallet address
 * @returns Array of jobs assigned to this freelancer
 */
export function getJobsByFreelancer(freelancerAddress: string): JobMetadata[] {
  return Array.from(jobsDB.values())
    .filter(job => job.freelancerAddress === freelancerAddress);
}

// ============================================
// WORK SUBMISSION FUNCTIONS
// ============================================

/**
 * Submit work for a job
 * @param submission - Work submission data
 * @returns The created submission
 */
export function submitWork(submission: Omit<WorkSubmission, 'id' | 'submittedAt'>): WorkSubmission {
  const id = `SUB_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
  
  const newSubmission: WorkSubmission = {
    ...submission,
    id,
    submittedAt: new Date().toISOString()
  };
  
  // Get existing submissions for this job
  const existing = submissionsDB.get(submission.jobId) || [];
  existing.push(newSubmission);
  submissionsDB.set(submission.jobId, existing);
  
  console.log(`[DB] Work submitted for job ${submission.jobId}`);
  
  return newSubmission;
}

/**
 * Get all submissions for a job
 * @param jobId - Job ID
 * @returns Array of submissions
 */
export function getSubmissionsByJob(jobId: string): WorkSubmission[] {
  return submissionsDB.get(jobId) || [];
}

/**
 * Get all submissions by a wallet address
 * @param walletAddress - Freelancer's wallet
 * @returns Array of submissions
 */
export function getSubmissionsByWallet(walletAddress: string): WorkSubmission[] {
  const allSubmissions: WorkSubmission[] = [];
  
  submissionsDB.forEach(submissions => {
    submissions.forEach(sub => {
      if (sub.walletAddress === walletAddress) {
        allSubmissions.push(sub);
      }
    });
  });
  
  return allSubmissions;
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Clear all data (for testing)
 */
export function clearAllData(): void {
  jobsDB.clear();
  submissionsDB.clear();
  console.log('[DB] All data cleared');
}

/**
 * Get database stats
 */
export function getStats(): { jobs: number; submissions: number } {
  let submissionCount = 0;
  submissionsDB.forEach(subs => submissionCount += subs.length);
  
  return {
    jobs: jobsDB.size,
    submissions: submissionCount
  };
}

// ============================================
// SEED DATA (for testing)
// ============================================

/**
 * Add sample data for testing
 */
export function seedDatabase(): void {
  // Sample job 1
  createJob({
    id: 'JOB_SAMPLE_1',
    title: 'Build a Landing Page',
    description: 'Create a modern, responsive landing page for our SaaS product',
    amountUSDC: 150,
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    clientAddress: 'GCLIENT123...SAMPLE'
  });
  
  // Sample job 2
  createJob({
    id: 'JOB_SAMPLE_2',
    title: 'Smart Contract Audit',
    description: 'Review and audit our Soroban smart contract for security issues',
    amountUSDC: 500,
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    clientAddress: 'GCLIENT456...SAMPLE'
  });
  
  console.log('[DB] Database seeded with sample data');
}
