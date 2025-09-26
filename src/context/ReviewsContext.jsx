import React, { createContext, useContext, useReducer, useEffect } from 'react';

const ReviewsContext = createContext();

// Mock reviews data
const mockReviews = [
  {
    id: 1,
    eventId: 1,
    userId: 2,
    userName: 'Jane Smith',
    userAvatar: null,
    rating: 5,
    title: 'Amazing conference!',
    comment: 'This was an incredible event. The speakers were knowledgeable and the content was very relevant. Would definitely recommend!',
    createdAt: new Date('2024-01-18'),
    helpful: 12,
    verified: true,
  },
  {
    id: 2,
    eventId: 1,
    userId: 4,
    userName: 'Alice Brown',
    userAvatar: null,
    rating: 4,
    title: 'Great experience overall',
    comment: 'Good networking opportunities and interesting talks. The venue was excellent but the lunch could have been better.',
    createdAt: new Date('2024-01-17'),
    helpful: 8,
    verified: true,
  },
  {
    id: 3,
    eventId: 3,
    userId: 2,
    userName: 'Jane Smith',
    userAvatar: null,
    rating: 5,
    title: 'Perfect workshop!',
    comment: 'The instructor was fantastic and the hands-on approach made learning so much easier. Highly recommend this workshop!',
    createdAt: new Date('2024-01-15'),
    helpful: 15,
    verified: true,
  },
];

const reviewsReducer = (state, action) => {
  switch (action.type) {
    case 'SET_REVIEWS':
      return {
        ...state,
        reviews: action.payload,
        loading: false,
      };
    case 'ADD_REVIEW':
      return {
        ...state,
        reviews: [action.payload, ...state.reviews],
      };
    case 'UPDATE_REVIEW':
      return {
        ...state,
        reviews: state.reviews.map(review =>
          review.id === action.payload.id ? action.payload : review
        ),
      };
    case 'DELETE_REVIEW':
      return {
        ...state,
        reviews: state.reviews.filter(review => review.id !== action.payload),
      };
    case 'MARK_HELPFUL':
      return {
        ...state,
        reviews: state.reviews.map(review =>
          review.id === action.payload
            ? { ...review, helpful: review.helpful + 1 }
            : review
        ),
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      };
    default:
      return state;
  }
};

const initialState = {
  reviews: [],
  loading: false,
};

export const ReviewsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reviewsReducer, initialState);

  useEffect(() => {
    // Load reviews from localStorage or use mock data
    const loadReviews = () => {
      const stored = localStorage.getItem('reviews');
      if (stored) {
        try {
          const reviews = JSON.parse(stored);
          dispatch({ type: 'SET_REVIEWS', payload: reviews });
        } catch (error) {
          console.error('Error loading reviews:', error);
          dispatch({ type: 'SET_REVIEWS', payload: mockReviews });
        }
      } else {
        dispatch({ type: 'SET_REVIEWS', payload: mockReviews });
      }
    };

    loadReviews();
  }, []);

  // Save reviews to localStorage whenever they change
  useEffect(() => {
    if (state.reviews.length > 0) {
      localStorage.setItem('reviews', JSON.stringify(state.reviews));
    }
  }, [state.reviews]);

  const addReview = (reviewData) => {
    const newReview = {
      id: Date.now(),
      ...reviewData,
      createdAt: new Date(),
      helpful: 0,
      verified: true, // Assume verified for demo
    };
    dispatch({ type: 'ADD_REVIEW', payload: newReview });
    return newReview;
  };

  const updateReview = (reviewId, updateData) => {
    const reviewToUpdate = state.reviews.find(review => review.id === reviewId);
    if (reviewToUpdate) {
      const updatedReview = { ...reviewToUpdate, ...updateData };
      dispatch({ type: 'UPDATE_REVIEW', payload: updatedReview });
    }
  };

  const deleteReview = (reviewId) => {
    dispatch({ type: 'DELETE_REVIEW', payload: reviewId });
  };

  const markHelpful = (reviewId) => {
    dispatch({ type: 'MARK_HELPFUL', payload: reviewId });
  };

  const getEventReviews = (eventId) => {
    return state.reviews.filter(review => review.eventId === eventId);
  };

  const getEventRating = (eventId) => {
    const eventReviews = getEventReviews(eventId);
    if (eventReviews.length === 0) return 0;

    const totalRating = eventReviews.reduce((sum, review) => sum + review.rating, 0);
    return (totalRating / eventReviews.length).toFixed(1);
  };

  const getUserReviews = (userId) => {
    return state.reviews.filter(review => review.userId === userId);
  };

  const canUserReviewEvent = (userId, eventId) => {
    // Check if user has already reviewed this event
    return !state.reviews.some(review =>
      review.userId === userId && review.eventId === eventId
    );
  };

  const value = {
    ...state,
    addReview,
    updateReview,
    deleteReview,
    markHelpful,
    getEventReviews,
    getEventRating,
    getUserReviews,
    canUserReviewEvent,
  };

  return (
    <ReviewsContext.Provider value={value}>
      {children}
    </ReviewsContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useReviews = () => {
  const context = useContext(ReviewsContext);
  if (!context) {
    throw new Error('useReviews must be used within a ReviewsProvider');
  }
  return context;
};
