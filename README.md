# Evoq - Event Management Portal

A modern, full-featured event management platform built with React, Vite, and Tailwind CSS. Evoq provides a comprehensive solution for both event organizers and attendees with separate interfaces for administrators and users.

## 🚀 Features

### For Attendees
- **Event Discovery** - Browse and search events with advanced filtering
- **Event Details** - Comprehensive event information with speaker details
- **Ticket Booking** - Multi-ticket selection with real-time pricing
- **Digital Tickets** - QR code tickets with download options
- **User Dashboard** - Personal event history and statistics
- **Notifications** - Real-time event updates and reminders

### For Administrators
- **Analytics Dashboard** - Revenue trends, event performance, and user metrics
- **Event Management** - Full CRUD operations with rich forms
- **User Management** - View user details, manage registrations, and user actions
- **System Monitoring** - Server status, activity logs, and quick actions

### Technical Features
- **Responsive Design** - Mobile-first design with Tailwind CSS
- **Dark Mode** - Complete theme switching with persistence
- **Real-time Notifications** - Web-based notification system
- **Modern UI** - Clean, intuitive interface with smooth animations
- **State Management** - React Context for global state management
- **Authentication** - JWT-based authentication with role-based access

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **Routing**: React Router DOM
- **Date Handling**: date-fns
- **State**: React Context API

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd evoq
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   ├── attendee/     # Attendee-specific components
│   └── admin/        # Admin-specific components
├── pages/
│   ├── attendee/     # Attendee pages
│   └── admin/        # Admin pages
├── context/          # React Context providers
├── services/         # API service functions
├── utils/            # Utility functions
└── hooks/            # Custom React hooks
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Customization

The application uses Tailwind CSS for styling. You can customize the theme by modifying:

- `tailwind.config.js` - Tailwind configuration
- `src/index.css` - Global styles and dark mode
- `src/context/ThemeContext.jsx` - Theme switching logic

## 📊 Features Overview

### Event Management
- Create, edit, and delete events
- Rich event forms with all necessary fields
- Speaker and venue information
- Ticket pricing and availability
- Category and tag management

### User Experience
- Intuitive navigation with role-based access
- Mobile-responsive design
- Dark/light mode toggle
- Real-time notifications
- Digital ticket generation

### Analytics & Reporting
- Revenue and event performance metrics
- User engagement analytics
- Geographic distribution
- Conversion rate tracking
- Export capabilities

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@evoq.com or join our Discord community.

---

Built with ❤️ using React and modern web technologies.
