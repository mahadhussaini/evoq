import React, { createContext, useContext, useReducer, useEffect } from 'react';

const NotificationContext = createContext();

// Mock notifications data
const mockNotifications = [
  {
    id: 1,
    type: 'reminder',
    title: 'Event Reminder',
    message: 'Your registered event "Tech Conference 2025" starts in 24 hours.',
    read: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    eventId: 1,
    actionUrl: '/events/1'
  },
  {
    id: 2,
    type: 'update',
    title: 'Event Update',
    message: 'The venue for "Digital Marketing Summit" has been changed to Grand Ballroom.',
    read: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    eventId: 2,
    actionUrl: '/events/2'
  },
  {
    id: 3,
    type: 'registration',
    title: 'Registration Confirmed',
    message: 'Your registration for "Design Workshop" has been confirmed.',
    read: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    eventId: 3,
    actionUrl: '/dashboard'
  },
  {
    id: 4,
    type: 'promotion',
    title: 'Special Offer',
    message: 'Get 20% off on your next event registration with code SAVE20.',
    read: true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    eventId: null,
    actionUrl: '/events'
  }
];

const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'SET_NOTIFICATIONS':
      return {
        ...state,
        notifications: action.payload,
        unreadCount: action.payload.filter(n => !n.read).length,
      };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.payload, ...state.notifications],
        unreadCount: state.unreadCount + (action.payload.read ? 0 : 1),
      };
    case 'MARK_AS_READ': {
      const updatedNotifications = state.notifications.map(notification =>
        notification.id === action.payload
          ? { ...notification, read: true }
          : notification
      );
      return {
        ...state,
        notifications: updatedNotifications,
        unreadCount: Math.max(0, state.unreadCount - 1),
      };
    }
    case 'MARK_ALL_AS_READ':
      return {
        ...state,
        notifications: state.notifications.map(notification => ({
          ...notification,
          read: true,
        })),
        unreadCount: 0,
      };
    case 'DELETE_NOTIFICATION': {
      const filteredNotifications = state.notifications.filter(
        notification => notification.id !== action.payload
      );
      const deletedNotification = state.notifications.find(
        notification => notification.id === action.payload
      );
      return {
        ...state,
        notifications: filteredNotifications,
        unreadCount: deletedNotification?.read
          ? state.unreadCount
          : Math.max(0, state.unreadCount - 1),
      };
    }
    default:
      return state;
  }
};

const initialState = {
  notifications: [],
  unreadCount: 0,
  loading: true,
};

export const NotificationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(notificationReducer, initialState);

  useEffect(() => {
    // Load notifications from localStorage or API
    const loadNotifications = () => {
      const stored = localStorage.getItem('notifications');
      if (stored) {
        try {
          const notifications = JSON.parse(stored);
          dispatch({ type: 'SET_NOTIFICATIONS', payload: notifications });
        } catch (error) {
          console.error('Error loading notifications:', error);
          dispatch({ type: 'SET_NOTIFICATIONS', payload: mockNotifications });
        }
      } else {
        dispatch({ type: 'SET_NOTIFICATIONS', payload: mockNotifications });
      }
    };

    loadNotifications();
  }, []);

  // Save notifications to localStorage whenever they change
  useEffect(() => {
    if (state.notifications.length > 0) {
      localStorage.setItem('notifications', JSON.stringify(state.notifications));
    }
  }, [state.notifications]);

  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now(),
      read: false,
      createdAt: new Date(),
      ...notification,
    };
    dispatch({ type: 'ADD_NOTIFICATION', payload: newNotification });
  };

  const markAsRead = (notificationId) => {
    dispatch({ type: 'MARK_AS_READ', payload: notificationId });
  };

  const markAllAsRead = () => {
    dispatch({ type: 'MARK_ALL_AS_READ' });
  };

  const deleteNotification = (notificationId) => {
    dispatch({ type: 'DELETE_NOTIFICATION', payload: notificationId });
  };

  // Utility functions for creating different types of notifications
  const createReminderNotification = (eventTitle, eventId, hoursUntil) => {
    const notification = {
      type: 'reminder',
      title: 'Event Reminder',
      message: `Your registered event "${eventTitle}" starts in ${hoursUntil} hour${hoursUntil > 1 ? 's' : ''}.`,
      eventId,
      actionUrl: `/events/${eventId}`,
    };
    addNotification(notification);
  };

  const createUpdateNotification = (eventTitle, eventId, updateMessage) => {
    const notification = {
      type: 'update',
      title: 'Event Update',
      message: `Update for "${eventTitle}": ${updateMessage}`,
      eventId,
      actionUrl: `/events/${eventId}`,
    };
    addNotification(notification);
  };

  const createRegistrationNotification = (eventTitle, eventId) => {
    const notification = {
      type: 'registration',
      title: 'Registration Confirmed',
      message: `Your registration for "${eventTitle}" has been confirmed.`,
      eventId,
      actionUrl: '/dashboard',
    };
    addNotification(notification);
  };

  const createPromotionNotification = (message, actionUrl = '/events') => {
    const notification = {
      type: 'promotion',
      title: 'Special Offer',
      message,
      eventId: null,
      actionUrl,
    };
    addNotification(notification);
  };

  const value = {
    ...state,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    createReminderNotification,
    createUpdateNotification,
    createRegistrationNotification,
    createPromotionNotification,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
