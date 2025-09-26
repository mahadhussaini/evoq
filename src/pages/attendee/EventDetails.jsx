import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  User,
  Building,
  Phone,
  Mail,
  CheckCircle,
  X,
  ArrowLeft,
  Minus,
  Plus
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import EventReviews from '../../components/attendee/EventReviews';
import SocialShare from '../../components/ui/SocialShare';
import { eventService } from '../../services/eventService';
import { useAuth } from '../../context/AuthContext';
import { useWaitlist } from '../../context/WaitlistContext';
import {
  formatPrice,
  formatDateTime,
  getCategoryColor,
  isEventUpcoming
} from '../../utils/helpers';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { joinWaitlist, isUserOnWaitlist, getWaitlistPosition } = useWaitlist();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showWaitlistModal, setShowWaitlistModal] = useState(false);
  const [ticketCount, setTicketCount] = useState(1);
  const [waitlistTickets, setWaitlistTickets] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [waitlistLoading, setWaitlistLoading] = useState(false);

  const loadEvent = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const eventData = await eventService.getEventById(id);
      setEvent(eventData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadEvent();
  }, [loadEvent]);

  const handleBookEvent = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setBookingLoading(true);
      const result = await eventService.registerForEvent(event.id, user.id, ticketCount);

      // Navigate to booking confirmation
      navigate(`/booking-confirmation/${result.registrationId}`, {
        state: { event, registration: result }
      });
    } catch (err) {
      alert('Booking failed: ' + err.message);
    } finally {
      setBookingLoading(false);
      setShowBookingModal(false);
    }
  };

  const handleJoinWaitlist = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setWaitlistLoading(true);
      await joinWaitlist(event.id, user.id, user.name, user.email, waitlistTickets);
      alert(`Successfully joined the waitlist! You are position #${getWaitlistPosition(user.id, event.id)}`);
      setShowWaitlistModal(false);
    } catch (err) {
      alert('Failed to join waitlist: ' + err.message);
    } finally {
      setWaitlistLoading(false);
    }
  };

  const increaseTickets = () => {
    if (ticketCount < event.availableTickets) {
      setTicketCount(prev => prev + 1);
    }
  };

  const decreaseTickets = () => {
    if (ticketCount > 1) {
      setTicketCount(prev => prev - 1);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="p-6 text-center">
          <X className="h-12 w-12 mx-auto text-red-500 mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Event Not Found</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={() => navigate('/events')}>
            Back to Events
          </Button>
        </Card>
      </div>
    );
  }

  if (!event) return null;

  const isUpcoming = isEventUpcoming(event.date, event.time);
  const totalAmount = event.price * ticketCount;

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => navigate('/events')}
        className="mb-6"
        icon={ArrowLeft}
      >
        Back to Events
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Event Image and Basic Info */}
          <Card className="overflow-hidden">
            <div className="aspect-video bg-gray-200 relative">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge variant={isUpcoming ? 'primary' : 'secondary'}>
                  {isUpcoming ? 'Upcoming' : 'Past Event'}
                </Badge>
                <Badge variant="default" className={getCategoryColor(event.category)}>
                  {event.category}
                </Badge>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {event.title}
                  </h1>
                  <p className="text-lg text-primary-600 font-semibold">
                    {formatPrice(event.price)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {formatDateTime(event.date, event.time)}
                    </p>
                    <p className="text-sm text-gray-500">
                      {event.endTime && `Ends at ${event.endTime}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">{event.location}</p>
                    <p className="text-sm text-gray-500">{event.venue.name}</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Users className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {event.availableTickets} tickets available
                    </p>
                    <p className="text-sm text-gray-500">
                      {event.totalTickets} total capacity
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <User className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">Organized by</p>
                    <p className="text-sm text-gray-500">{event.organizer}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                {isUpcoming && event.availableTickets > 0 && (
                  <Button
                    onClick={() => setShowBookingModal(true)}
                    className="flex-1 sm:flex-none"
                    size="large"
                  >
                    Book Tickets Now
                  </Button>
                )}

                <SocialShare
                  event={event}
                  url={`${window.location.origin}/events/${event.id}`}
                  title={`Check out "${event.title}" on EventHub!`}
                  description={`${event.description} - ${formatDateTime(event.date, event.time)} at ${event.location}`}
                />
              </div>

              {isUpcoming && event.availableTickets === 0 && (
                <div className="text-center space-y-3">
                  <Badge variant="danger" size="large">
                    Sold Out
                  </Badge>
                  {user && !isUserOnWaitlist(user.id, event.id) ? (
                    <div>
                      <p className="text-sm text-gray-600 mb-3">
                        Join the waitlist to be notified when tickets become available
                      </p>
                      <Button
                        onClick={() => setShowWaitlistModal(true)}
                        variant="outline"
                        className="w-full md:w-auto"
                      >
                        Join Waitlist
                      </Button>
                    </div>
                  ) : user && isUserOnWaitlist(user.id, event.id) ? (
                    <div>
                      <Badge variant="warning" size="small">
                        You're on the waitlist (Position #{getWaitlistPosition(user.id, event.id)})
                      </Badge>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-600">
                      Login to join the waitlist
                    </p>
                  )}
                </div>
              )}

              {!isUpcoming && (
                <div className="text-center py-4">
                  <Badge variant="secondary" size="large">
                    Event has passed
                  </Badge>
                </div>
              )}
            </div>
          </Card>

          {/* Event Description */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">About This Event</h2>
            <p className="text-gray-700 leading-relaxed">{event.description}</p>
          </Card>

          {/* Speakers */}
          {event.speakers && event.speakers.length > 0 && (
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Speakers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {event.speakers.map((speaker, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{speaker.name}</h3>
                      <p className="text-sm text-primary-600">{speaker.role}</p>
                      <p className="text-sm text-gray-600">{speaker.company}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Schedule */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Event Schedule</h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-primary-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">
                    {event.time} - {event.endTime}
                  </p>
                  <p className="text-sm text-gray-600">Main Event</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Tags */}
          {event.tags && event.tags.length > 0 && (
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Tags</h2>
              <div className="flex flex-wrap gap-2">
                {event.tags.map((tag, index) => (
                  <Badge key={index} variant="default">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Venue Details */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Venue Details</h2>
            <div className="space-y-3">
              <div className="flex items-start">
                <Building className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">{event.venue.name}</p>
                  <p className="text-sm text-gray-600">{event.venue.address}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Users className="h-5 w-5 text-gray-400 mr-3" />
                <p className="text-sm text-gray-600">
                  Capacity: {event.venue.capacity} people
                </p>
              </div>
            </div>
          </Card>

          {/* Quick Stats */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Event Stats</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Available Tickets</span>
                <span className="font-medium text-gray-900">
                  {event.availableTickets}/{event.totalTickets}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Ticket Price</span>
                <span className="font-medium text-gray-900">
                  {formatPrice(event.price)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Sold Tickets</span>
                <span className="font-medium text-gray-900">
                  {event.totalTickets - event.availableTickets}
                </span>
              </div>
            </div>
          </Card>

          {/* Organizer Info */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Organizer</h2>
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                <Building className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">{event.organizer}</p>
                <p className="text-sm text-gray-600">Event Organizer</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-8">
        <EventReviews eventId={id} />
      </div>

      {/* Booking Modal */}
      <Modal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        title="Book Tickets"
        size="medium"
      >
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {event.title}
            </h3>
            <p className="text-gray-600">{formatDateTime(event.date, event.time)}</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-700">Ticket Price</span>
              <span className="font-medium">{formatPrice(event.price)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Number of Tickets</span>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="small"
                  onClick={decreaseTickets}
                  disabled={ticketCount <= 1}
                  icon={Minus}
                  className="p-2"
                />
                <span className="w-12 text-center font-medium">{ticketCount}</span>
                <Button
                  variant="outline"
                  size="small"
                  onClick={increaseTickets}
                  disabled={ticketCount >= event.availableTickets}
                  icon={Plus}
                  className="p-2"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <div className="flex justify-between text-lg font-semibold">
              <span>Total Amount</span>
              <span className="text-primary-600">{formatPrice(totalAmount)}</span>
            </div>
          </div>

          <div className="text-xs text-gray-500 text-center">
            By proceeding, you agree to our terms and conditions.
          </div>

          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={() => setShowBookingModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleBookEvent}
              loading={bookingLoading}
              className="flex-1"
            >
              Confirm Booking
            </Button>
          </div>
        </div>
      </Modal>

      {/* Waitlist Modal */}
      <Modal
        isOpen={showWaitlistModal}
        onClose={() => setShowWaitlistModal(false)}
        title="Join Waitlist"
        size="medium"
      >
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {event?.title}
            </h3>
            <p className="text-gray-600">{event && formatDateTime(event.date, event.time)}</p>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="h-4 w-4 text-blue-600" />
                </div>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">
                  You'll be notified when tickets become available
                </p>
                <p className="text-sm text-blue-700">
                  Join the waitlist to get priority access to tickets.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Tickets Requested
              </label>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="small"
                  onClick={() => setWaitlistTickets(Math.max(1, waitlistTickets - 1))}
                  disabled={waitlistTickets <= 1}
                  icon={Minus}
                  className="p-2"
                />
                <span className="w-12 text-center font-medium">{waitlistTickets}</span>
                <Button
                  variant="outline"
                  size="small"
                  onClick={() => setWaitlistTickets(waitlistTickets + 1)}
                  icon={Plus}
                  className="p-2"
                />
              </div>
            </div>
          </div>

          <div className="text-xs text-gray-500 text-center">
            By joining the waitlist, you agree to be contacted when tickets become available.
            You can leave the waitlist at any time.
          </div>

          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={() => setShowWaitlistModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleJoinWaitlist}
              loading={waitlistLoading}
              className="flex-1"
            >
              Join Waitlist
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default EventDetails;
