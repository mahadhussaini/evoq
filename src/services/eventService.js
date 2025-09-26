// Mock data and API service for events
import { addDays } from 'date-fns';

// Sample event data
const sampleEvents = [
  {
    id: 1,
    title: 'Tech Conference 2025',
    description: 'A comprehensive conference covering the latest in technology trends, AI, and software development.',
    category: 'Technology',
    date: addDays(new Date(), 7),
    time: '09:00',
    endTime: '17:00',
    location: 'Convention Center, New York',
    venue: {
      name: 'Grand Convention Center',
      address: '123 Conference Ave, New York, NY 10001',
      capacity: 500,
    },
    price: 199,
    availableTickets: 150,
    totalTickets: 500,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    speakers: [
      { name: 'Dr. Sarah Johnson', role: 'AI Research Director', company: 'TechCorp' },
      { name: 'Mike Chen', role: 'Senior Software Engineer', company: 'DevCorp' },
    ],
    organizer: 'TechEvents Inc.',
    tags: ['Technology', 'AI', 'Software'],
    status: 'upcoming',
  },
  {
    id: 2,
    title: 'Digital Marketing Summit',
    description: 'Learn from industry experts about the latest digital marketing strategies and tools.',
    category: 'Marketing',
    date: addDays(new Date(), 14),
    time: '10:00',
    endTime: '16:00',
    location: 'Business Center, San Francisco',
    venue: {
      name: 'SF Business Center',
      address: '456 Market St, San Francisco, CA 94105',
      capacity: 200,
    },
    price: 149,
    availableTickets: 75,
    totalTickets: 200,
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80',
    speakers: [
      { name: 'Emma Wilson', role: 'Marketing Director', company: 'GrowthCo' },
      { name: 'James Rodriguez', role: 'Social Media Expert', company: 'SocialTech' },
    ],
    organizer: 'Marketing Pros',
    tags: ['Marketing', 'Digital', 'Strategy'],
    status: 'upcoming',
  },
  {
    id: 3,
    title: 'Design Workshop: UX/UI Fundamentals',
    description: 'Hands-on workshop covering user experience and interface design principles.',
    category: 'Design',
    date: addDays(new Date(), 3),
    time: '13:00',
    endTime: '18:00',
    location: 'Design Studio, Los Angeles',
    venue: {
      name: 'Creative Design Studio',
      address: '789 Design Blvd, Los Angeles, CA 90210',
      capacity: 50,
    },
    price: 89,
    availableTickets: 12,
    totalTickets: 50,
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&q=80',
    speakers: [
      { name: 'Alex Turner', role: 'Lead UX Designer', company: 'DesignCorp' },
    ],
    organizer: 'Design Academy',
    tags: ['Design', 'UX', 'UI', 'Workshop'],
    status: 'upcoming',
  },
  {
    id: 4,
    title: 'Startup Networking Event',
    description: 'Connect with entrepreneurs, investors, and industry professionals.',
    category: 'Networking',
    date: addDays(new Date(), -5),
    time: '18:00',
    endTime: '21:00',
    location: 'Rooftop Venue, Chicago',
    venue: {
      name: 'Sky Lounge',
      address: '321 High St, Chicago, IL 60601',
      capacity: 100,
    },
    price: 0,
    availableTickets: 0,
    totalTickets: 100,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',
    speakers: [],
    organizer: 'Startup Hub',
    tags: ['Networking', 'Startup', 'Business'],
    status: 'completed',
  },
];

// Mock API functions
export const eventService = {
  // Get all events with optional filters
  async getEvents(filters = {}) {
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay

    let filteredEvents = [...sampleEvents];

    // Apply search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredEvents = filteredEvents.filter(event =>
        event.title.toLowerCase().includes(searchTerm) ||
        event.description.toLowerCase().includes(searchTerm) ||
        event.location.toLowerCase().includes(searchTerm) ||
        event.organizer.toLowerCase().includes(searchTerm) ||
        event.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    // Apply category filter
    if (filters.category && filters.category !== 'all') {
      filteredEvents = filteredEvents.filter(event =>
        event.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    // Apply status filter
    if (filters.status && filters.status !== 'all') {
      if (filters.status === 'upcoming') {
        filteredEvents = filteredEvents.filter(event => {
          const eventDate = new Date(event.date);
          const now = new Date();
          return eventDate >= now;
        });
      } else if (filters.status === 'past') {
        filteredEvents = filteredEvents.filter(event => {
          const eventDate = new Date(event.date);
          const now = new Date();
          return eventDate < now;
        });
      }
    }

    // Apply date range filter
    if (filters.dateRange && filters.dateRange !== 'all') {
      const now = new Date();
      filteredEvents = filteredEvents.filter(event => {
        const eventDate = new Date(event.date);
        switch (filters.dateRange) {
          case 'today': {
            return eventDate.toDateString() === now.toDateString();
          }
          case 'week': {
            const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
            return eventDate >= now && eventDate <= weekFromNow;
          }
          case 'month': {
            const monthFromNow = new Date(now.getFullYear(), now.getMonth() + 1, now.getDate());
            return eventDate >= now && eventDate <= monthFromNow;
          }
          case 'quarter': {
            const quarterFromNow = new Date(now.getFullYear(), now.getMonth() + 3, now.getDate());
            return eventDate >= now && eventDate <= quarterFromNow;
          }
          default:
            return true;
        }
      });
    }

    // Apply price range filter
    if (filters.priceRange && filters.priceRange !== 'all') {
      filteredEvents = filteredEvents.filter(event => {
        switch (filters.priceRange) {
          case 'free':
            return event.price === 0;
          case 'under50':
            return event.price > 0 && event.price < 50;
          case '50to100':
            return event.price >= 50 && event.price <= 100;
          case '100to200':
            return event.price > 100 && event.price <= 200;
          case 'over200':
            return event.price > 200;
          default:
            return true;
        }
      });
    }

    // Apply location filter
    if (filters.location && filters.location !== 'all') {
      filteredEvents = filteredEvents.filter(event =>
        event.location === filters.location
      );
    }

    // Apply organizer filter
    if (filters.organizer && filters.organizer !== 'all') {
      filteredEvents = filteredEvents.filter(event =>
        event.organizer === filters.organizer
      );
    }

    // Apply sorting
    if (filters.sortBy) {
      filteredEvents.sort((a, b) => {
        switch (filters.sortBy) {
          case 'date':
            return new Date(a.date) - new Date(b.date);
          case 'price':
            return a.price - b.price;
          case 'title':
            return a.title.localeCompare(b.title);
          default:
            return 0;
        }
      });
    }

    return {
      events: filteredEvents,
      total: filteredEvents.length,
    };
  },

  // Get event by ID
  async getEventById(id) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const event = sampleEvents.find(e => e.id === parseInt(id));
    if (!event) {
      throw new Error('Event not found');
    }
    return event;
  },

  // Register for event
  async registerForEvent(eventId, userId, ticketCount = 1) {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const event = sampleEvents.find(e => e.id === parseInt(eventId));
    if (!event) {
      throw new Error('Event not found');
    }
    
    if (event.availableTickets < ticketCount) {
      throw new Error('Not enough tickets available');
    }
    
    // Simulate registration
    event.availableTickets -= ticketCount;
    
    return {
      success: true,
      registrationId: `REG-${Date.now()}`,
      event: event,
      tickets: ticketCount,
      totalAmount: event.price * ticketCount,
    };
  },

  // Get user registrations
  async getUserRegistrations() {
    await new Promise(resolve => setTimeout(resolve, 400));

    // Mock user registrations
    return [
      {
        id: 'REG-1',
        event: sampleEvents[0],
        registrationDate: new Date(),
        tickets: 1,
        totalAmount: sampleEvents[0].price,
        status: 'confirmed',
      },
      {
        id: 'REG-2',
        event: sampleEvents[3],
        registrationDate: addDays(new Date(), -10),
        tickets: 1,
        totalAmount: 0,
        status: 'attended',
      },
    ];
  },

  // Admin functions
  async createEvent(eventData) {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const newEvent = {
      id: Date.now(),
      ...eventData,
      availableTickets: eventData.totalTickets,
      status: 'upcoming',
    };
    
    sampleEvents.push(newEvent);
    return newEvent;
  },

  async updateEvent(id, eventData) {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const index = sampleEvents.findIndex(e => e.id === parseInt(id));
    if (index === -1) {
      throw new Error('Event not found');
    }
    
    sampleEvents[index] = { ...sampleEvents[index], ...eventData };
    return sampleEvents[index];
  },

  async deleteEvent(id) {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const index = sampleEvents.findIndex(e => e.id === parseInt(id));
    if (index === -1) {
      throw new Error('Event not found');
    }
    
    sampleEvents.splice(index, 1);
    return { success: true };
  },

  // Get event statistics
  async getEventStats() {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const totalEvents = sampleEvents.length;
    const upcomingEvents = sampleEvents.filter(e => e.status === 'upcoming').length;
    const completedEvents = sampleEvents.filter(e => e.status === 'completed').length;
    const totalRevenue = sampleEvents.reduce((sum, event) => 
      sum + (event.totalTickets - event.availableTickets) * event.price, 0
    );
    const totalAttendees = sampleEvents.reduce((sum, event) => 
      sum + (event.totalTickets - event.availableTickets), 0
    );
    
    return {
      totalEvents,
      upcomingEvents,
      completedEvents,
      totalRevenue,
      totalAttendees,
    };
  },
};

export default eventService;
