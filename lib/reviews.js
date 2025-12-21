// Reviews and Ratings System
// This module handles storing and retrieving reviews for freelancers

// In-memory storage (would be database in production)
let reviews = [
  {
    id: "review_1",
    jobId: "job_1",
    freelancerAddress: "GFREELANCER1",
    clientAddress: "GCLIENT1",
    rating: 5,
    comment: "Excellent work! Delivered on time and exceeded expectations.",
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    jobTitle: "Build E-commerce Website"
  },
  {
    id: "review_2",
    jobId: "job_2",
    freelancerAddress: "GFREELANCER2",
    clientAddress: "GCLIENT2",
    rating: 4,
    comment: "Great communication and quality work. Would hire again.",
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    jobTitle: "Logo Design"
  },
  {
    id: "review_3",
    jobId: "job_3",
    freelancerAddress: "GFREELANCER1",
    clientAddress: "GCLIENT3",
    rating: 5,
    comment: "Outstanding developer! Very professional and skilled.",
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    jobTitle: "Mobile App Development"
  }
];

// Create a new review
export const createReview = async (reviewData) => {
  const review = {
    id: `review_${Date.now()}`,
    ...reviewData,
    createdAt: new Date().toISOString()
  };
  reviews.push(review);
  return review;
};

// Get all reviews for a freelancer
export const getFreelancerReviews = async (freelancerAddress) => {
  return reviews.filter(r => r.freelancerAddress === freelancerAddress);
};

// Get all reviews by a client
export const getClientReviews = async (clientAddress) => {
  return reviews.filter(r => r.clientAddress === clientAddress);
};

// Get review for a specific job
export const getJobReview = async (jobId) => {
  return reviews.find(r => r.jobId === jobId) || null;
};

// Get all reviews
export const getAllReviews = async () => {
  return reviews;
};

// Calculate average rating for a freelancer
export const getFreelancerRating = async (freelancerAddress) => {
  const freelancerReviews = reviews.filter(r => r.freelancerAddress === freelancerAddress);
  if (freelancerReviews.length === 0) return { average: 0, count: 0 };
  
  const sum = freelancerReviews.reduce((acc, r) => acc + r.rating, 0);
  return {
    average: sum / freelancerReviews.length,
    count: freelancerReviews.length
  };
};

// Get top rated freelancers
export const getTopFreelancers = async (limit = 10) => {
  const freelancerMap = {};
  
  reviews.forEach(review => {
    if (!freelancerMap[review.freelancerAddress]) {
      freelancerMap[review.freelancerAddress] = {
        address: review.freelancerAddress,
        totalRating: 0,
        reviewCount: 0,
        completedJobs: 0
      };
    }
    freelancerMap[review.freelancerAddress].totalRating += review.rating;
    freelancerMap[review.freelancerAddress].reviewCount += 1;
    freelancerMap[review.freelancerAddress].completedJobs += 1;
  });
  
  const freelancers = Object.values(freelancerMap).map(f => ({
    ...f,
    averageRating: f.reviewCount > 0 ? f.totalRating / f.reviewCount : 0
  }));
  
  return freelancers
    .sort((a, b) => b.averageRating - a.averageRating || b.completedJobs - a.completedJobs)
    .slice(0, limit);
};

// Get reviews for a user (freelancer) - alias for getFreelancerReviews
export const getUserReviews = async (userAddress) => {
  return reviews.filter(r => r.freelancerAddress === userAddress);
};

// Get average rating for a user
export const getAverageRating = async (userAddress) => {
  const userReviews = reviews.filter(r => r.freelancerAddress === userAddress);
  if (userReviews.length === 0) return 0;
  
  const sum = userReviews.reduce((acc, r) => acc + r.rating, 0);
  return sum / userReviews.length;
};

export default {
  createReview,
  getFreelancerReviews,
  getClientReviews,
  getJobReview,
  getAllReviews,
  getFreelancerRating,
  getTopFreelancers,
  getUserReviews,
  getAverageRating
};
