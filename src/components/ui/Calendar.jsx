import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  DollarSign
} from 'lucide-react';
import Card from './Card';
import Button from './Button';
import Badge from './Badge';
import { formatDate, formatPrice, getCategoryColor } from '../../utils/helpers';

const Calendar = ({ events = [], onEventClick, onDateClick, selectedDate }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month'); // month, week, day

  const today = new Date();

  // Get events for a specific date
  const getEventsForDate = (date) => {
    return events.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  // Generate calendar days for current month
  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay()); // Start from Sunday

    const days = [];
    const current = new Date(startDate);

    for (let i = 0; i < 42; i++) { // 6 weeks * 7 days
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }

    return days;
  };

  const calendarDays = generateCalendarDays();

  // Navigation functions
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Check if date is in current month
  const isCurrentMonth = (date) => {
    return date.getMonth() === currentDate.getMonth();
  };

  // Check if date is today
  const isToday = (date) => {
    return date.toDateString() === today.toDateString();
  };

  // Check if date is selected
  const isSelected = (date) => {
    return selectedDate && date.toDateString() === selectedDate.toDateString();
  };

  // Format month and year
  const formatMonthYear = (date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  // Week day headers
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const EventPreview = ({ event, compact = false }) => {
    if (compact) {
      return (
        <div className="text-xs p-1 bg-primary-100 text-primary-800 rounded truncate">
          {event.title}
        </div>
      );
    }

    return (
      <Card className="mb-3 p-3 hover:shadow-md transition-shadow cursor-pointer" onClick={() => onEventClick?.(event)}>
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-gray-900 truncate">{event.title}</h4>
            <div className="flex items-center text-sm text-gray-600 mt-1">
              <Clock className="h-3 w-3 mr-1" />
              {event.time}
            </div>
            <div className="flex items-center text-sm text-gray-600 mt-1">
              <MapPin className="h-3 w-3 mr-1" />
              <span className="truncate">{event.location}</span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <Badge variant="default" className={`text-xs ${getCategoryColor(event.category)}`}>
                {event.category}
              </Badge>
              <span className="text-sm font-medium text-primary-600">
                {formatPrice(event.price)}
              </span>
            </div>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      {/* Calendar Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="small"
            onClick={goToPreviousMonth}
            icon={ChevronLeft}
          />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {formatMonthYear(currentDate)}
          </h2>
          <Button
            variant="outline"
            size="small"
            onClick={goToNextMonth}
            icon={ChevronRight}
          />
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="small"
            onClick={goToToday}
            disabled={isToday(currentDate)}
          >
            Today
          </Button>

          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value)}
            className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="month">Month</option>
            <option value="week">Week</option>
            <option value="day">Day</option>
          </select>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="p-4">
        {/* Week Headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map(day => (
            <div key={day} className="p-2 text-center text-sm font-medium text-gray-600 dark:text-gray-400">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((date, index) => {
            const dayEvents = getEventsForDate(date);

            return (
              <div
                key={index}
                className={`
                  min-h-[100px] p-2 border border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer transition-colors
                  ${isCurrentMonth(date) ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-700'}
                  ${isToday(date) ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-600' : ''}
                  ${isSelected(date) ? 'ring-2 ring-primary-500 border-primary-500' : ''}
                  hover:bg-gray-50 dark:hover:bg-gray-700
                `}
                onClick={() => onDateClick?.(date)}
              >
                <div className={`text-sm font-medium mb-1 ${
                  isToday(date) ? 'text-blue-600 dark:text-blue-400' :
                  isCurrentMonth(date) ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500'
                }`}>
                  {date.getDate()}
                </div>

                {/* Events for this day */}
                <div className="space-y-1">
                  {dayEvents.slice(0, 3).map(event => (
                    <EventPreview key={event.id} event={event} compact />
                  ))}
                  {dayEvents.length > 3 && (
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      +{dayEvents.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Date Events (if in day/week view) */}
      {selectedDate && viewMode === 'day' && (
        <div className="border-t border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Events on {formatDate(selectedDate)}
          </h3>

          {getEventsForDate(selectedDate).length === 0 ? (
            <p className="text-gray-600 dark:text-gray-400">No events scheduled for this day.</p>
          ) : (
            <div className="space-y-3">
              {getEventsForDate(selectedDate).map(event => (
                <EventPreview key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Calendar;
