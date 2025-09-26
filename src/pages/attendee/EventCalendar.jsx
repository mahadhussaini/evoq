import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar as CalendarIcon, List, Grid } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Calendar from '../../components/ui/Calendar';
import { eventService } from '../../services/eventService';

const EventCalendar = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [viewMode, setViewMode] = useState('calendar'); // calendar or list
  const navigate = useNavigate();

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const result = await eventService.getEvents();
      setEvents(result.events);
    } catch (error) {
      console.error('Error loading events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEventClick = (event) => {
    navigate(`/events/${event.id}`);
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
  };

  const selectedDateEvents = selectedDate
    ? events.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate.toDateString() === selectedDate.toDateString();
      })
    : [];

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Event Calendar
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          View and organize events by date
        </p>
      </div>

      {/* View Toggle */}
      <div className="flex items-center space-x-4 mb-6">
        <Button
          variant={viewMode === 'calendar' ? 'primary' : 'outline'}
          onClick={() => setViewMode('calendar')}
          icon={CalendarIcon}
        >
          Calendar View
        </Button>
        <Button
          variant={viewMode === 'list' ? 'primary' : 'outline'}
          onClick={() => setViewMode('list')}
          icon={List}
        >
          List View
        </Button>
      </div>

      {viewMode === 'calendar' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <Calendar
              events={events}
              onEventClick={handleEventClick}
              onDateClick={handleDateClick}
              selectedDate={selectedDate}
            />
          </div>

          {/* Selected Date Events */}
          <div>
            {selectedDate ? (
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Events on {selectedDate.toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </h3>

                {selectedDateEvents.length === 0 ? (
                  <p className="text-gray-600 dark:text-gray-400">
                    No events scheduled for this day.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {selectedDateEvents.map(event => (
                      <div
                        key={event.id}
                        className="p-3 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        onClick={() => handleEventClick(event)}
                      >
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {event.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {event.time} • {event.location}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm font-medium text-primary-600">
                            ${event.price}
                          </span>
                          <span className="text-xs bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 px-2 py-1 rounded">
                            {event.category}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            ) : (
              <Card>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Select a Date
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Click on any date in the calendar to view events for that day.
                </p>
              </Card>
            )}
          </div>
        </div>
      ) : (
        /* List View */
        <Card>
          <div className="space-y-4">
            {events.length === 0 ? (
              <div className="text-center py-12">
                <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No events found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  There are no events scheduled at the moment.
                </p>
              </div>
            ) : (
              events
                .sort((a, b) => new Date(a.date) - new Date(b.date))
                .map(event => (
                  <div
                    key={event.id}
                    className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => handleEventClick(event)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                        <CalendarIcon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {event.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(event.date).toLocaleDateString()} at {event.time}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-500">
                          {event.location} • {event.organizer}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-primary-600 dark:text-primary-400">
                        ${event.price}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {event.availableTickets} tickets left
                      </div>
                    </div>
                  </div>
                ))
            )}
          </div>
        </Card>
      )}
    </div>
  );
};

export default EventCalendar;
