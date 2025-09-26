// Event templates for quick creation
export const eventTemplates = [
  {
    id: 'tech-conference',
    name: 'Tech Conference',
    description: 'A comprehensive technology conference covering latest trends and innovations',
    category: 'technology',
    defaultData: {
      title: 'Tech Conference 2025',
      description: 'Join us for an exciting day of technology innovation, featuring keynote speakers, workshops, and networking opportunities. Discover the latest trends in AI, blockchain, cloud computing, and software development.',
      category: 'technology',
      location: 'Convention Center, Downtown',
      venueName: 'Grand Convention Center',
      venueAddress: '123 Convention Blvd, Downtown, ST 12345',
      capacity: 500,
      price: 199,
      time: '09:00',
      endTime: '17:00',
      organizer: 'TechEvents Inc.',
      tags: ['Technology', 'Innovation', 'Networking'],
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80'
    }
  },
  {
    id: 'business-workshop',
    name: 'Business Workshop',
    description: 'Interactive workshop focused on business development and leadership',
    category: 'business',
    defaultData: {
      title: 'Business Leadership Workshop',
      description: 'Enhance your business acumen with our comprehensive workshop covering leadership strategies, team management, strategic planning, and business development techniques.',
      category: 'business',
      location: 'Business Center, Midtown',
      venueName: 'Executive Business Center',
      venueAddress: '456 Business Ave, Midtown, ST 12345',
      capacity: 50,
      price: 149,
      time: '10:00',
      endTime: '16:00',
      organizer: 'Business Excellence Group',
      tags: ['Business', 'Leadership', 'Workshop'],
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80'
    }
  },
  {
    id: 'design-seminar',
    name: 'Design Seminar',
    description: 'Creative design seminar with hands-on sessions and expert speakers',
    category: 'design',
    defaultData: {
      title: 'UX/UI Design Seminar',
      description: 'Dive deep into user experience and interface design principles. Learn from industry experts about design thinking, prototyping, user research, and creating exceptional digital experiences.',
      category: 'design',
      location: 'Design Studio, Arts District',
      venueName: 'Creative Design Studio',
      venueAddress: '789 Design St, Arts District, ST 12345',
      capacity: 75,
      price: 89,
      time: '13:00',
      endTime: '18:00',
      organizer: 'Design Institute',
      tags: ['Design', 'UX', 'UI', 'Seminar'],
      image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&q=80'
    }
  },
  {
    id: 'marketing-summit',
    name: 'Marketing Summit',
    description: 'Annual marketing summit with industry leaders and networking events',
    category: 'marketing',
    defaultData: {
      title: 'Digital Marketing Summit',
      description: 'Connect with marketing professionals and learn about the latest digital marketing strategies, social media trends, content marketing, SEO, and conversion optimization techniques.',
      category: 'marketing',
      location: 'Conference Hall, Business District',
      venueName: 'Metropolitan Conference Hall',
      venueAddress: '321 Marketing Blvd, Business District, ST 12345',
      capacity: 300,
      price: 299,
      time: '08:30',
      endTime: '17:30',
      organizer: 'Marketing Association',
      tags: ['Marketing', 'Digital', 'Strategy', 'Networking'],
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80'
    }
  },
  {
    id: 'networking-mixer',
    name: 'Networking Mixer',
    description: 'Casual networking event for professionals to connect and collaborate',
    category: 'networking',
    defaultData: {
      title: 'Professional Networking Mixer',
      description: 'Join fellow professionals for an evening of networking, cocktails, and meaningful connections. Perfect opportunity to expand your professional network and discover new business opportunities.',
      category: 'networking',
      location: 'Rooftop Lounge, Downtown',
      venueName: 'Skyline Rooftop Lounge',
      venueAddress: '555 High Street, Downtown, ST 12345',
      capacity: 100,
      price: 25,
      time: '18:00',
      endTime: '21:00',
      organizer: 'Professional Network Hub',
      tags: ['Networking', 'Professional', 'Business'],
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80'
    }
  },
  {
    id: 'webinar-online',
    name: 'Online Webinar',
    description: 'Virtual webinar accessible from anywhere with live Q&A',
    category: 'technology',
    defaultData: {
      title: 'Virtual Tech Webinar',
      description: 'Join our expert panel for an interactive online session covering cutting-edge technology topics. Participate in live discussions and get your questions answered by industry professionals.',
      category: 'technology',
      location: 'Online (Zoom)',
      venueName: 'Virtual Event Platform',
      venueAddress: 'Online Event',
      capacity: 1000,
      price: 0,
      time: '14:00',
      endTime: '15:30',
      organizer: 'Tech Learning Platform',
      tags: ['Webinar', 'Online', 'Technology', 'Virtual'],
      image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&q=80'
    }
  },
  {
    id: 'charity-fundraiser',
    name: 'Charity Fundraiser',
    description: 'Charity event combining entertainment with fundraising activities',
    category: 'networking',
    defaultData: {
      title: 'Annual Charity Gala',
      description: 'Support our cause while enjoying an elegant evening of dining, entertainment, and networking. All proceeds go directly to supporting local community programs and initiatives.',
      category: 'networking',
      location: 'Grand Ballroom, City Center',
      venueName: 'Royal Grand Ballroom',
      venueAddress: '999 Charity Way, City Center, ST 12345',
      capacity: 200,
      price: 150,
      time: '19:00',
      endTime: '23:00',
      organizer: 'Community Foundation',
      tags: ['Charity', 'Fundraiser', 'Community', 'Gala'],
      image: 'https://images.unsplash.com/photo-1464047736614-af63643285bf?w=800&q=80'
    }
  },
  {
    id: 'startup-pitch',
    name: 'Startup Pitch Event',
    description: 'Pitch competition for startups seeking investment and mentorship',
    category: 'business',
    defaultData: {
      title: 'Startup Pitch Night',
      description: 'Watch innovative startups pitch their ideas to a panel of investors and industry experts. Network with entrepreneurs, investors, and potential partners in a dynamic startup ecosystem.',
      category: 'business',
      location: 'Innovation Hub, Tech District',
      venueName: 'Innovation Hub',
      venueAddress: '777 Startup Lane, Tech District, ST 12345',
      capacity: 150,
      price: 15,
      time: '18:30',
      endTime: '21:30',
      organizer: 'Startup Accelerator',
      tags: ['Startup', 'Pitch', 'Investment', 'Innovation'],
      image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80'
    }
  }
];

export const getTemplateById = (id) => {
  return eventTemplates.find(template => template.id === id);
};

export const getTemplatesByCategory = (category) => {
  if (!category || category === 'all') return eventTemplates;
  return eventTemplates.filter(template => template.category === category);
};

export const getTemplateCategories = () => {
  const categories = [...new Set(eventTemplates.map(template => template.category))];
  return categories.map(category => ({
    value: category,
    label: category.charAt(0).toUpperCase() + category.slice(1),
    count: eventTemplates.filter(template => template.category === category).length
  }));
};
