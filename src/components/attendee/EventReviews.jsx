import React, { useState, useEffect, useCallback } from 'react';
import { ThumbsUp, User, Flag, MessageSquare, Star } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import StarRating from '../ui/StarRating';
import Modal from '../ui/Modal';
import { useAuth } from '../../context/AuthContext';
import { useReviews } from '../../context/ReviewsContext';
import { formatDate } from '../../utils/helpers';

const EventReviews = ({ eventId }) => {
  const { user } = useAuth();
  const {
    getEventReviews,
    getEventRating,
    addReview,
    markHelpful,
    canUserReviewEvent
  } = useReviews();

  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    rating: 0,
    title: '',
    comment: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [filterBy, setFilterBy] = useState('all');

  const loadReviews = useCallback(() => {
    const eventReviews = getEventReviews(eventId);
    const avgRating = parseFloat(getEventRating(eventId));

    let sortedReviews = [...eventReviews];

    // Sort reviews
    switch (sortBy) {
      case 'newest':
        sortedReviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'oldest':
        sortedReviews.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'highest':
        sortedReviews.sort((a, b) => b.rating - a.rating);
        break;
      case 'lowest':
        sortedReviews.sort((a, b) => a.rating - b.rating);
        break;
      case 'helpful':
        sortedReviews.sort((a, b) => b.helpful - a.helpful);
        break;
      default:
        break;
    }

    // Filter reviews
    if (filterBy !== 'all') {
      const ratingFilter = parseInt(filterBy);
      sortedReviews = sortedReviews.filter(review => review.rating === ratingFilter);
    }

    setReviews(sortedReviews);
    setAverageRating(avgRating);
  }, [eventId, sortBy, filterBy, getEventReviews, getEventRating]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (!user || reviewForm.rating === 0) return;

    setSubmitting(true);
    try {
      const newReview = {
        eventId: parseInt(eventId),
        userId: user.id,
        userName: user.name,
        rating: reviewForm.rating,
        title: reviewForm.title,
        comment: reviewForm.comment,
      };

      addReview(newReview);
      setShowReviewModal(false);
      setReviewForm({ rating: 0, title: '', comment: '' });
      loadReviews(); // Refresh reviews
    } catch (error) {
      console.error('Error submitting review:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleMarkHelpful = (reviewId) => {
    markHelpful(reviewId);
    loadReviews(); // Refresh to show updated helpful count
  };

  const canReview = user && canUserReviewEvent(user.id, parseInt(eventId));

  // Rating distribution
  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      distribution[review.rating] = (distribution[review.rating] || 0) + 1;
    });
    return distribution;
  };

  const ratingDistribution = getRatingDistribution();

  const ReviewItem = ({ review }) => (
    <Card className="mb-4">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
            <User className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <div className="font-medium text-gray-900 dark:text-white">
              {review.userName}
            </div>
            <div className="text-sm text-gray-500">
              {formatDate(review.createdAt)}
            </div>
          </div>
        </div>

        {review.verified && (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Verified Attendee
          </span>
        )}
      </div>

      <div className="mb-3">
        <StarRating rating={review.rating} size="small" />
      </div>

      {review.title && (
        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
          {review.title}
        </h4>
      )}

      <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
        {review.comment}
      </p>

      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="small"
          onClick={() => handleMarkHelpful(review.id)}
          icon={ThumbsUp}
          className="text-gray-500 hover:text-gray-700"
        >
          Helpful ({review.helpful})
        </Button>

        <Button
          variant="ghost"
          size="small"
          onClick={() => alert('Report functionality coming soon')}
          icon={Flag}
          className="text-gray-500 hover:text-red-600"
        >
          Report
        </Button>
      </div>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Reviews Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Reviews & Ratings
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            See what attendees are saying about this event
          </p>
        </div>

        {canReview && (
          <Button onClick={() => setShowReviewModal(true)} icon={MessageSquare}>
            Write a Review
          </Button>
        )}
      </div>

      {/* Rating Overview */}
      {reviews.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">
                {averageRating}
              </div>
              <StarRating rating={Math.round(averageRating)} size="large" className="justify-center mb-2" />
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Based on {reviews.length} review{reviews.length !== 1 ? 's' : ''}
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
              Rating Breakdown
            </h4>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map(rating => (
                <div key={rating} className="flex items-center space-x-2">
                  <span className="text-sm w-3">{rating}</span>
                  <Star className="h-3 w-3 text-yellow-400 fill-current" />
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full"
                      style={{
                        width: `${reviews.length > 0 ? (ratingDistribution[rating] / reviews.length) * 100 : 0}%`
                      }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400 w-8">
                    {ratingDistribution[rating]}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Filters and Sorting */}
      {reviews.length > 0 && (
        <Card className="p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Rated</option>
                <option value="lowest">Lowest Rated</option>
                <option value="helpful">Most Helpful</option>
              </select>

              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>

            <div className="text-sm text-gray-600 dark:text-gray-400">
              {reviews.length} review{reviews.length !== 1 ? 's' : ''}
            </div>
          </div>
        </Card>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <Card className="p-12 text-center">
            <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No reviews yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Be the first to share your experience with this event.
            </p>
            {canReview && (
              <Button onClick={() => setShowReviewModal(true)}>
                Write the First Review
              </Button>
            )}
          </Card>
        ) : (
          reviews.map(review => (
            <ReviewItem key={review.id} review={review} />
          ))
        )}
      </div>

      {/* Write Review Modal */}
      <Modal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        title="Write a Review"
        size="large"
      >
        <form onSubmit={handleSubmitReview} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Overall Rating *
            </label>
            <StarRating
              rating={reviewForm.rating}
              interactive={true}
              onRatingChange={(rating) => setReviewForm(prev => ({ ...prev, rating }))}
              size="large"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Review Title
            </label>
            <input
              type="text"
              value={reviewForm.title}
              onChange={(e) => setReviewForm(prev => ({ ...prev, title: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
              placeholder="Summarize your experience..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Your Review *
            </label>
            <textarea
              value={reviewForm.comment}
              onChange={(e) => setReviewForm(prev => ({ ...prev, comment: e.target.value }))}
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
              placeholder="Share your thoughts about this event..."
              required
            />
          </div>

          <div className="text-sm text-gray-600 dark:text-gray-400">
            Your review will be visible to other users and help others make informed decisions.
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowReviewModal(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={submitting}
              disabled={reviewForm.rating === 0 || !reviewForm.comment.trim()}
            >
              Submit Review
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default EventReviews;
