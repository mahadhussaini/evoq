import React, { createContext, useContext, useReducer, useEffect } from 'react';

const WaitlistContext = createContext();

// Mock waitlist data
const mockWaitlist = [
  {
    id: 1,
    eventId: 3,
    userId: 2,
    userName: 'Jane Smith',
    userEmail: 'jane@example.com',
    requestedTickets: 2,
    joinedAt: new Date('2024-01-15'),
    position: 1,
    notified: false,
  },
  {
    id: 2,
    eventId: 3,
    userId: 4,
    userName: 'Alice Brown',
    userEmail: 'alice@example.com',
    requestedTickets: 1,
    joinedAt: new Date('2024-01-16'),
    position: 2,
    notified: false,
  },
];

const waitlistReducer = (state, action) => {
  switch (action.type) {
    case 'SET_WAITLIST':
      return {
        ...state,
        waitlist: action.payload,
        loading: false,
      };
    case 'ADD_TO_WAITLIST':
      return {
        ...state,
        waitlist: [...state.waitlist, action.payload],
      };
    case 'REMOVE_FROM_WAITLIST':
      return {
        ...state,
        waitlist: state.waitlist.filter(item => item.id !== action.payload),
      };
    case 'UPDATE_WAITLIST_POSITION':
      return {
        ...state,
        waitlist: state.waitlist.map(item =>
          item.eventId === action.payload.eventId
            ? { ...item, position: item.position - 1 }
            : item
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
  waitlist: [],
  loading: false,
};

export const WaitlistProvider = ({ children }) => {
  const [state, dispatch] = useReducer(waitlistReducer, initialState);

  useEffect(() => {
    // Load waitlist from localStorage or use mock data
    const loadWaitlist = () => {
      const stored = localStorage.getItem('waitlist');
      if (stored) {
        try {
          const waitlist = JSON.parse(stored);
          dispatch({ type: 'SET_WAITLIST', payload: waitlist });
        } catch (error) {
          console.error('Error loading waitlist:', error);
          dispatch({ type: 'SET_WAITLIST', payload: mockWaitlist });
        }
      } else {
        dispatch({ type: 'SET_WAITLIST', payload: mockWaitlist });
      }
    };

    loadWaitlist();
  }, []);

  // Save waitlist to localStorage whenever it changes
  useEffect(() => {
    if (state.waitlist.length >= 0) {
      localStorage.setItem('waitlist', JSON.stringify(state.waitlist));
    }
  }, [state.waitlist]);

  const joinWaitlist = async (eventId, userId, userName, userEmail, requestedTickets = 1) => {
    // Check if user is already on waitlist for this event
    const existingEntry = state.waitlist.find(
      item => item.eventId === eventId && item.userId === userId
    );

    if (existingEntry) {
      throw new Error('You are already on the waitlist for this event');
    }

    // Calculate position
    const eventWaitlist = state.waitlist.filter(item => item.eventId === eventId);
    const position = eventWaitlist.length + 1;

    const waitlistEntry = {
      id: Date.now(),
      eventId,
      userId,
      userName,
      userEmail,
      requestedTickets,
      joinedAt: new Date(),
      position,
      notified: false,
    };

    dispatch({ type: 'ADD_TO_WAITLIST', payload: waitlistEntry });
    return waitlistEntry;
  };

  const leaveWaitlist = (waitlistId) => {
    const entryToRemove = state.waitlist.find(item => item.id === waitlistId);
    if (entryToRemove) {
      dispatch({ type: 'REMOVE_FROM_WAITLIST', payload: waitlistId });

      // Update positions for remaining entries in the same event
      const eventWaitlist = state.waitlist
        .filter(item => item.eventId === entryToRemove.eventId && item.id !== waitlistId)
        .map((item, index) => ({ ...item, position: index + 1 }));

      // Re-add updated entries
      eventWaitlist.forEach(entry => {
        dispatch({ type: 'REMOVE_FROM_WAITLIST', payload: entry.id });
        dispatch({ type: 'ADD_TO_WAITLIST', payload: entry });
      });
    }
  };

  const getEventWaitlist = (eventId) => {
    return state.waitlist
      .filter(item => item.eventId === eventId)
      .sort((a, b) => a.position - b.position);
  };

  const getUserWaitlist = (userId) => {
    return state.waitlist.filter(item => item.userId === userId);
  };

  const isUserOnWaitlist = (userId, eventId) => {
    return state.waitlist.some(item => item.userId === userId && item.eventId === eventId);
  };

  const processWaitlistForEvent = (eventId, availableTickets) => {
    // This would be called when tickets become available
    const eventWaitlist = getEventWaitlist(eventId);

    if (eventWaitlist.length === 0 || availableTickets <= 0) return;

    // Notify users based on availability
    const usersToNotify = eventWaitlist.slice(0, availableTickets);

    usersToNotify.forEach(user => {
      // In a real app, this would send an email notification
      console.log(`Notifying ${user.userName} about available tickets for event ${eventId}`);
    });

    return usersToNotify;
  };

  const getWaitlistPosition = (userId, eventId) => {
    const entry = state.waitlist.find(item => item.userId === userId && item.eventId === eventId);
    return entry ? entry.position : null;
  };

  const value = {
    ...state,
    joinWaitlist,
    leaveWaitlist,
    getEventWaitlist,
    getUserWaitlist,
    isUserOnWaitlist,
    processWaitlistForEvent,
    getWaitlistPosition,
  };

  return (
    <WaitlistContext.Provider value={value}>
      {children}
    </WaitlistContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useWaitlist = () => {
  const context = useContext(WaitlistContext);
  if (!context) {
    throw new Error('useWaitlist must be used within a WaitlistProvider');
  }
  return context;
};
