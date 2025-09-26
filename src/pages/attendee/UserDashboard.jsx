import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  CheckCircle,
  Download,
  Eye,
  MapPin,
  Users,
  TrendingUp,
  Ticket,
  Star,
  Bell
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import StarRating from '../../components/ui/StarRating';
import { eventService } from '../../services/eventService';
import { useAuth } from '../../context/AuthContext';
import { useReviews } from '../../context/ReviewsContext';
import { useWaitlist } from '../../context/WaitlistContext';
import {
  formatPrice,
  formatDate,
  formatDateTime,
  isEventUpcoming
} from '../../utils/helpers';

const UserDashboard = () => {
  const { user } = useAuth();
  const { getUserReviews } = useReviews();
  const { getUserWaitlist, leaveWaitlist } = useWaitlist();
  const [registrations, setRegistrations] = useState([]);
  const [userReviews, setUserReviews] = useState([]);
  const [waitlistEntries, setWaitlistEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUserData = useCallback(async () => {
    if (!user) return;

    try {
      setLoading(true);
      const [registrationsData, reviewsData, waitlistData] = await Promise.all([
        eventService.getUserRegistrations(),
        Promise.resolve(getUserReviews(user.id)),
        Promise.resolve(getUserWaitlist(user.id))
      ]);
      setRegistrations(registrationsData);
      setUserReviews(reviewsData);
      setWaitlistEntries(waitlistData);
    } catch (err) {
      console.error('Error loading user data:', err);
    } finally {
      setLoading(false);
    }
  }, [user, getUserReviews, getUserWaitlist]);

  useEffect(() => {
    loadUserData();
  }, [loadUserData]);

  const handleLeaveWaitlist = (waitlistId) => {
    if (window.confirm('Are you sure you want to leave this waitlist?')) {
      leaveWaitlist(waitlistId);
      loadUserData(); // Refresh data
    }
  };


  const upcomingEvents = registrations.filter(reg =>
    isEventUpcoming(reg.event.date, reg.event.time)
  );

  const pastEvents = registrations.filter(reg =>
    !isEventUpcoming(reg.event.date, reg.event.time)
  );

  const totalSpent = registrations.reduce((sum, reg) => sum + reg.totalAmount, 0);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600">
          Here's an overview of your event registrations.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center">
            <div className="p-3 bg-primary-100 rounded-lg">
              <Ticket className="h-6 w-6 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Events</p>
              <p className="text-2xl font-bold text-gray-900">{registrations.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Upcoming</p>
              <p className="text-2xl font-bold text-gray-900">{upcomingEvents.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Attended</p>
              <p className="text-2xl font-bold text-gray-900">{pastEvents.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Spent</p>
              <p className="text-2xl font-bold text-gray-900">{formatPrice(totalSpent)}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Reviews Written</p>
              <p className="text-2xl font-bold text-gray-900">{userReviews.length}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Events */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Upcoming Events</h2>
            <Badge variant="primary">{upcomingEvents.length}</Badge>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No upcoming events</h3>
              <p className="text-gray-600 mb-4">
                You haven't registered for any upcoming events yet.
              </p>
              <Link to="/events">
                <Button>Browse Events</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingEvents.map((registration) => (
                <div key={registration.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {registration.event.title}
                      </h3>
                      <div className="flex items-center text-sm text-gray-600 mb-2">
                        <Calendar className="h-4 w-4 mr-2" />
                        {formatDateTime(registration.event.date, registration.event.time)}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        {registration.event.location}
                      </div>
                    </div>
                    <Badge variant="primary">Upcoming</Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      <span className="font-medium">{registration.tickets}</span> ticket{registration.tickets > 1 ? 's' : ''} •
                      <span className="font-medium ml-1">{formatPrice(registration.totalAmount)}</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="small"
                        onClick={() => alert(`Viewing ticket ${registration.id}`)}
                        icon={Eye}
                      >
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="small"
                        onClick={() => alert(`Downloading ticket ${registration.id}`)}
                        icon={Download}
                      >
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Past Events */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Past Events</h2>
            <Badge variant="secondary">{pastEvents.length}</Badge>
          </div>

          {pastEvents.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No past events</h3>
              <p className="text-gray-600">
                Your attended events will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {pastEvents.map((registration) => (
                <div key={registration.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {registration.event.title}
                      </h3>
                      <div className="flex items-center text-sm text-gray-600 mb-2">
                        <Calendar className="h-4 w-4 mr-2" />
                        {formatDateTime(registration.event.date, registration.event.time)}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        {registration.event.location}
                      </div>
                    </div>
                    <Badge variant="success">Attended</Badge>
                  </div>

                  <div className="text-sm text-gray-600">
                    <span className="font-medium">{registration.tickets}</span> ticket{registration.tickets > 1 ? 's' : ''} •
                    <span className="font-medium ml-1">{formatPrice(registration.totalAmount)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* My Reviews */}
      {userReviews.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">My Reviews</h2>
            <Badge variant="primary">{userReviews.length}</Badge>
          </div>

          <div className="space-y-4">
            {userReviews.slice(0, 3).map((review) => (
              <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {review.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      Event ID: {review.eventId}
                    </p>
                    <p className="text-sm text-gray-700 line-clamp-2">
                      {review.comment}
                    </p>
                  </div>
                  <StarRating rating={review.rating} size="small" />
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>Helpful: {review.helpful}</span>
                  <span>{formatDate(review.createdAt)}</span>
                </div>
              </div>
            ))}

            {userReviews.length > 3 && (
              <div className="text-center pt-4">
                <Button variant="outline" onClick={() => alert('View all reviews coming soon!')}>
                  View All Reviews ({userReviews.length})
                </Button>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* Waitlist */}
      {waitlistEntries.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Waitlist Entries</h2>
            <Badge variant="warning">{waitlistEntries.length}</Badge>
          </div>

          <div className="space-y-4">
            {waitlistEntries.map((entry) => (
              <div key={entry.id} className="border border-yellow-200 rounded-lg p-4 bg-yellow-50">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Event #{entry.eventId}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      Requested: {entry.requestedTickets} ticket{entry.requestedTickets > 1 ? 's' : ''}
                    </p>
                    <p className="text-sm text-gray-500">
                      Joined on {formatDate(entry.joinedAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge variant="warning" className="mb-2">
                      Position #{entry.position}
                    </Badge>
                    <br />
                    <Button
                      variant="outline"
                      size="small"
                      onClick={() => handleLeaveWaitlist(entry.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      Leave Waitlist
                    </Button>
                  </div>
                </div>

                <div className="text-sm text-yellow-700 bg-yellow-100 p-3 rounded">
                  <Clock className="h-4 w-4 inline mr-2" />
                  You'll be notified by email when tickets become available.
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="mt-8">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link to="/events">
              <Button icon={Calendar} className="w-full">
                Browse More Events
              </Button>
            </Link>
            <Link to="/calendar">
              <Button variant="outline" icon={Eye} className="w-full">
                View Calendar
              </Button>
            </Link>
            <Link to="/notifications">
              <Button variant="outline" icon={Bell} className="w-full">
                Notifications
              </Button>
            </Link>
            <Button
              variant="outline"
              icon={Download}
              onClick={() => alert('Download all tickets feature coming soon!')}
              className="w-full"
            >
              Download All Tickets
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default UserDashboard;
