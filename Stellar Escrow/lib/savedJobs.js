// Saved/Bookmarked Jobs System
// Allows users to save jobs for later

let savedJobs = {
  "GFREELANCER_DEMO_ADDRESS": ["job_1", "job_2"],
  "GCLIENT_DEMO_ADDRESS": []
};

// Get saved jobs for a user
export const getSavedJobs = async (userAddress) => {
  return savedJobs[userAddress] || [];
};

// Save a job
export const saveJob = async (userAddress, jobId) => {
  if (!savedJobs[userAddress]) {
    savedJobs[userAddress] = [];
  }
  if (!savedJobs[userAddress].includes(jobId)) {
    savedJobs[userAddress].push(jobId);
  }
  return savedJobs[userAddress];
};

// Unsave a job
export const unsaveJob = async (userAddress, jobId) => {
  if (savedJobs[userAddress]) {
    savedJobs[userAddress] = savedJobs[userAddress].filter(id => id !== jobId);
  }
  return savedJobs[userAddress];
};

// Check if job is saved
export const isJobSaved = async (userAddress, jobId) => {
  return savedJobs[userAddress]?.includes(jobId) || false;
};

// Get saved jobs count
export const getSavedJobsCount = async (userAddress) => {
  return savedJobs[userAddress]?.length || 0;
};

export default {
  getSavedJobs,
  saveJob,
  unsaveJob,
  isJobSaved,
  getSavedJobsCount
};
