import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  CheckCircle,
  Calendar,
  MapPin,
  Users,
  Download,
  Mail,
  Home,
  QrCode,
  Clock
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { formatDate, formatPrice, formatDateTime } from '../../utils/helpers';
import { generateTicketPDF, generateSimpleTicket } from '../../utils/ticketGenerator';
import { useAuth } from '../../context/AuthContext';

const BookingConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [bookingData, setBookingData] = useState(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    // Get booking data from navigation state
    if (location.state?.event && location.state?.registration) {
      setBookingData({
        event: location.state.event,
        registration: location.state.registration,
      });
    } else {
      // If no state, redirect to events
      navigate('/events');
    }
  }, [location.state, navigate]);

  const handleDownloadTicket = async () => {
    if (!bookingData || !user) return;

    setDownloading(true);
    try {
      await generateTicketPDF(
        bookingData.registration,
        bookingData.event,
        user
      );
    } catch (error) {
      console.error('Error generating ticket:', error);
      // Fallback to simple text ticket
      await generateSimpleTicket(
        bookingData.registration,
        bookingData.event,
        user
      );
    } finally {
      setDownloading(false);
    }
  };

  const handleEmailTicket = () => {
    if (!user) return;

    // Simulate email sending
    alert(`Ticket has been sent to ${user.email}`);
  };

  if (!bookingData) {
    return (
      <div className="flex justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  const { event, registration } = bookingData;

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <CheckCircle className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Booking Confirmed!
        </h1>
        <p className="text-gray-600">
          Your tickets have been successfully booked. Check your email for confirmation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Booking Details */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Booking Details</h2>
              <Badge variant="success" size="large">
                Confirmed
              </Badge>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Booking ID</span>
                <span className="font-mono font-medium text-gray-900">
                  {registration.registrationId}
                </span>
              </div>

              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Number of Tickets</span>
                <span className="font-medium text-gray-900">
                  {registration.tickets} ticket{registration.tickets > 1 ? 's' : ''}
                </span>
              </div>

              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Total Amount</span>
                <span className="font-semibold text-lg text-primary-600">
                  {formatPrice(registration.totalAmount)}
                </span>
              </div>

              <div className="flex justify-between items-center py-3">
                <span className="text-gray-600">Booking Date</span>
                <span className="font-medium text-gray-900">
                  {formatDate(new Date())}
                </span>
              </div>
            </div>
          </Card>

          {/* Event Information */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Event Information</h2>

            <div className="aspect-video bg-gray-200 rounded-lg mb-6 relative overflow-hidden">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">{event.title}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </div>

              <p className="text-gray-700 leading-relaxed">{event.description}</p>
            </div>
          </Card>

          {/* Important Information */}
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Important Information</h2>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start">
                <Clock className="h-4 w-4 text-primary-600 mr-2 mt-0.5" />
                <p>Please arrive 30 minutes before the event starts for check-in.</p>
              </div>
              <div className="flex items-start">
                <QrCode className="h-4 w-4 text-primary-600 mr-2 mt-0.5" />
                <p>Bring a valid ID and your booking confirmation for entry.</p>
              </div>
              <div className="flex items-start">
                <Mail className="h-4 w-4 text-primary-600 mr-2 mt-0.5" />
                <p>You will receive an email confirmation with your ticket details.</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Action Buttons */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ticket Actions</h3>
            <div className="space-y-3">
              <Button
                onClick={handleDownloadTicket}
                className="w-full"
                icon={Download}
                loading={downloading}
                disabled={downloading}
              >
                {downloading ? 'Generating...' : 'Download Tickets'}
              </Button>

              <Button
                variant="outline"
                onClick={handleEmailTicket}
                className="w-full"
                icon={Mail}
              >
                Email Tickets
              </Button>
            </div>
          </Card>

          {/* QR Code Placeholder */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Digital Ticket</h3>
            <div className="bg-gray-100 rounded-lg p-6 text-center">
              <QrCode className="h-16 w-16 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-2">Booking ID</p>
              <p className="font-mono text-xs text-gray-800">
                {registration.registrationId}
              </p>
            </div>
            <p className="text-xs text-gray-500 text-center mt-3">
              Show this QR code at the event entrance
            </p>
          </Card>

          {/* Navigation */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">What's Next?</h3>
            <div className="space-y-3">
              <Button
                variant="outline"
                onClick={() => navigate('/dashboard')}
                className="w-full"
                icon={Home}
              >
                View My Dashboard
              </Button>

              <Button
                variant="ghost"
                onClick={() => navigate('/events')}
                className="w-full"
              >
                Browse More Events
              </Button>
            </div>
          </Card>

          {/* Contact Support */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h3>
            <div className="text-sm text-gray-600">
              <p className="mb-2">Contact our support team:</p>
              <p className="font-medium">support@evoq.com</p>
              <p className="text-xs mt-1">Response time: 24 hours</p>
            </div>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-sm text-gray-500">
        <p>Thank you for choosing Evoq! We look forward to seeing you at the event.</p>
      </div>
    </div>
  );
};

export default BookingConfirmation;
