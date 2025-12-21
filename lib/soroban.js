/**
 * Soroban Smart Contract Integration
 * Escrow contract functions for job management, funding, and payments
 */

// Job status enum matching smart contract
export const JobStatus = {
  CREATED: "CREATED",
  FUNDED: "FUNDED", 
  ACTIVE: "ACTIVE",
  SUBMITTED: "SUBMITTED",
  COMPLETED: "COMPLETED",
  REFUNDED: "REFUNDED",
  DISPUTED: "DISPUTED"
};

// Mock contract address (replace with actual deployed contract)
const ESCROW_CONTRACT_ID = "CCXVDIGMR6WTXZQX6BTVGXGMRPXW6IFWZOQHG5LWMFMWVMASPDKDGKZM";

// SSR-safe localStorage helper
const STORAGE_KEY = "escrowJobs";
const getStorage = () => {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
};
const setStorage = (jobs) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  }
};

/**
 * Create a new job on the escrow contract
 * @param {string} clientAddress - Job poster's Stellar address
 * @param {object} jobData - Job details (title, description, deadline, amount)
 * @returns {Promise<object>} Created job with ID
 */
export async function createJob(clientAddress, jobData) {
  // Mock implementation - replace with actual Soroban contract call
  const jobId = `JOB_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  const job = {
    id: jobId,
    clientAddress,
    freelancerAddress: null,
    title: jobData.title,
    description: jobData.description,
    amountUSDC: parseFloat(jobData.amount),
    deadline: jobData.deadline,
    status: JobStatus.CREATED,
    createdAt: new Date().toISOString(),
    submittedWork: null,
    platformFee: parseFloat(jobData.amount) * 0.05 // 5% platform fee
  };
  
  // Store in localStorage for demo
  const jobs = getStorage();
  jobs.push(job);
  setStorage(jobs);
  
  return job;
}

/**
 * Deposit USDC funds into escrow for a job
 * @param {string} jobId - Job ID
 * @param {string} clientAddress - Client's wallet address
 * @param {number} amount - Amount in USDC
 * @returns {Promise<object>} Updated job
 */
export async function depositFunds(jobId, clientAddress, amount) {
  const jobs = getStorage();
  const jobIndex = jobs.findIndex(j => j.id === jobId);
  
  if (jobIndex === -1) throw new Error("Job not found");
  if (jobs[jobIndex].clientAddress !== clientAddress) throw new Error("Not authorized");
  if (jobs[jobIndex].status !== JobStatus.CREATED) throw new Error("Job already funded");
  
  jobs[jobIndex].status = JobStatus.FUNDED;
  jobs[jobIndex].fundedAt = new Date().toISOString();
  setStorage(jobs);
  
  return jobs[jobIndex];
}

/**
 * Freelancer accepts a funded job
 * @param {string} jobId - Job ID
 * @param {string} freelancerAddress - Freelancer's wallet address
 * @returns {Promise<object>} Updated job
 */
export async function acceptJob(jobId, freelancerAddress) {
  const jobs = getStorage();
  const jobIndex = jobs.findIndex(j => j.id === jobId);
  
  if (jobIndex === -1) throw new Error("Job not found");
  if (jobs[jobIndex].status !== JobStatus.FUNDED) throw new Error("Job not available");
  if (jobs[jobIndex].freelancerAddress) throw new Error("Job already accepted");
  
  jobs[jobIndex].status = JobStatus.ACTIVE;
  jobs[jobIndex].freelancerAddress = freelancerAddress;
  jobs[jobIndex].acceptedAt = new Date().toISOString();
  setStorage(jobs);
  
  return jobs[jobIndex];
}

/**
 * Freelancer submits completed work
 * @param {string} jobId - Job ID
 * @param {string} freelancerAddress - Freelancer's wallet address
 * @param {object} workData - Submitted work details
 * @returns {Promise<object>} Updated job
 */
export async function submitWork(jobId, freelancerAddress, workData) {
  const jobs = getStorage();
  const jobIndex = jobs.findIndex(j => j.id === jobId);
  
  if (jobIndex === -1) throw new Error("Job not found");
  if (jobs[jobIndex].freelancerAddress !== freelancerAddress) throw new Error("Not authorized");
  if (jobs[jobIndex].status !== JobStatus.ACTIVE) throw new Error("Cannot submit work");
  
  jobs[jobIndex].status = JobStatus.SUBMITTED;
  jobs[jobIndex].submittedWork = {
    description: workData.description,
    files: workData.files || [],
    submittedAt: new Date().toISOString()
  };
  setStorage(jobs);
  
  return jobs[jobIndex];
}

/**
 * Client approves submitted work and releases payment
 * @param {string} jobId - Job ID
 * @param {string} clientAddress - Client's wallet address
 * @returns {Promise<object>} Updated job with payment details
 */
export async function approveWork(jobId, clientAddress) {
  const jobs = getStorage();
  const jobIndex = jobs.findIndex(j => j.id === jobId);
  
  if (jobIndex === -1) throw new Error("Job not found");
  if (jobs[jobIndex].clientAddress !== clientAddress) throw new Error("Not authorized");
  if (jobs[jobIndex].status !== JobStatus.SUBMITTED) throw new Error("No work to approve");
  
  const job = jobs[jobIndex];
  const freelancerPayment = job.amountUSDC - job.platformFee;
  
  jobs[jobIndex].status = JobStatus.COMPLETED;
  jobs[jobIndex].completedAt = new Date().toISOString();
  jobs[jobIndex].payment = {
    freelancerAmount: freelancerPayment,
    platformFee: job.platformFee,
    paidAt: new Date().toISOString()
  };
  setStorage(jobs);
  
  return jobs[jobIndex];
}

/**
 * Client rejects submitted work
 * @param {string} jobId - Job ID
 * @param {string} clientAddress - Client's wallet address
 * @param {string} reason - Rejection reason
 * @returns {Promise<object>} Updated job
 */
export async function rejectWork(jobId, clientAddress, reason) {
  const jobs = getStorage();
  const jobIndex = jobs.findIndex(j => j.id === jobId);
  
  if (jobIndex === -1) throw new Error("Job not found");
  if (jobs[jobIndex].clientAddress !== clientAddress) throw new Error("Not authorized");
  if (jobs[jobIndex].status !== JobStatus.SUBMITTED) throw new Error("No work to reject");
  
  jobs[jobIndex].status = JobStatus.ACTIVE; // Back to active for revision
  jobs[jobIndex].rejectionReason = reason;
  jobs[jobIndex].submittedWork = null;
  setStorage(jobs);
  
  return jobs[jobIndex];
}

/**
 * Refund client if deadline exceeded
 * @param {string} jobId - Job ID
 * @returns {Promise<object>} Updated job
 */
export async function refundClient(jobId) {
  const jobs = getStorage();
  const jobIndex = jobs.findIndex(j => j.id === jobId);
  
  if (jobIndex === -1) throw new Error("Job not found");
  
  const job = jobs[jobIndex];
  const deadline = new Date(job.deadline);
  const now = new Date();
  
  if (now < deadline) throw new Error("Deadline not yet passed");
  if (job.status === JobStatus.COMPLETED) throw new Error("Job already completed");
  if (job.status === JobStatus.REFUNDED) throw new Error("Already refunded");
  
  jobs[jobIndex].status = JobStatus.REFUNDED;
  jobs[jobIndex].refundedAt = new Date().toISOString();
  setStorage(jobs);
  
  return jobs[jobIndex];
}

/**
 * Get all jobs from escrow
 * @returns {Promise<array>} List of all jobs
 */
export async function getAllJobs() {
  return getStorage();
}

/**
 * Get job by ID
 * @param {string} jobId - Job ID
 * @returns {Promise<object|null>} Job or null
 */
export async function getJob(jobId) {
  const jobs = getStorage();
  return jobs.find(j => j.id === jobId) || null;
}

/**
 * Get jobs by client address
 * @param {string} clientAddress - Client's wallet address
 * @returns {Promise<array>} Client's jobs
 */
export async function getClientJobs(clientAddress) {
  const jobs = getStorage();
  return jobs.filter(j => j.clientAddress === clientAddress);
}

/**
 * Get jobs by freelancer address
 * @param {string} freelancerAddress - Freelancer's wallet address
 * @returns {Promise<array>} Freelancer's jobs
 */
export async function getFreelancerJobs(freelancerAddress) {
  const jobs = getStorage();
  return jobs.filter(j => j.freelancerAddress === freelancerAddress);
}

/**
 * Get available jobs (funded, not yet accepted)
 * @returns {Promise<array>} Available jobs
 */
export async function getAvailableJobs() {
  const jobs = getStorage();
  return jobs.filter(j => j.status === JobStatus.FUNDED);
}

/**
 * Check and process deadline refunds
 * @returns {Promise<array>} Jobs that were refunded
 */
export async function processDeadlineRefunds() {
  const jobs = getStorage();
  const now = new Date();
  const refundedJobs = [];
  
  jobs.forEach((job, index) => {
    const deadline = new Date(job.deadline);
    if (now > deadline && 
        job.status !== JobStatus.COMPLETED && 
        job.status !== JobStatus.REFUNDED) {
      jobs[index].status = JobStatus.REFUNDED;
      jobs[index].refundedAt = now.toISOString();
      jobs[index].refundReason = "Deadline exceeded";
      refundedJobs.push(jobs[index]);
    }
  });
  
  setStorage(jobs);
  return refundedJobs;
}
