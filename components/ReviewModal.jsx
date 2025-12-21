"use client";

import { useState } from "react";
import { createReview } from "@/lib/reviews";

export default function ReviewModal({ job, clientAddress, onClose, onSubmit }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Please select a rating");
      return;
    }
    if (!comment.trim()) {
      alert("Please add a comment");
      return;
    }

    setSubmitting(true);
    try {
      await createReview({
        jobId: job.id,
        freelancerAddress: job.freelancerAddress,
        clientAddress: clientAddress,
        rating,
        comment,
        jobTitle: job.title
      });
      onSubmit();
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md animate-slideUp">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Rate Freelancer</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Job Info */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <p className="text-sm text-gray-500">Job Completed</p>
            <p className="font-semibold text-gray-900">{job.title}</p>
          </div>

          {/* Star Rating */}
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-3">How would you rate the freelancer?</p>
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="text-4xl transition-transform hover:scale-110"
                >
                  <span className={`${
                    star <= (hoverRating || rating) ? "text-yellow-400" : "text-gray-300"
                  }`}>
                    ★
                  </span>
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="mt-2 text-sm font-medium text-gray-600">
                {rating === 5 ? "Excellent! 🎉" :
                 rating === 4 ? "Great! 👍" :
                 rating === 3 ? "Good 👌" :
                 rating === 2 ? "Fair 😐" : "Needs Improvement 😕"}
              </p>
            )}
          </div>

          {/* Comment */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2 font-semibold">
              Your Review
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none min-h-24 resize-none"
              placeholder="Share your experience working with this freelancer..."
              required
            />
          </div>

          {/* Submit */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
            >
              Skip
            </button>
            <button
              type="submit"
              disabled={submitting || rating === 0}
              className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-white font-semibold disabled:opacity-50 hover:shadow-lg transition-all"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
