import React, { useState, useEffect } from 'react';
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  Calendar,
  MapPin,
  Users,
  DollarSign,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Clock,
  Copy,
  Download
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { eventService } from '../../services/eventService';
import { eventTemplates } from '../../data/eventTemplates';
import { formatDate, formatPrice, isEventUpcoming } from '../../utils/helpers';

const EventManagement = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedEvents, setSelectedEvents] = useState([]);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'technology',
    date: '',
    time: '',
    endTime: '',
    location: '',
    venueName: '',
    venueAddress: '',
    capacity: '',
    price: '',
    image: '',
    tags: '',
    organizer: ''
  });

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const result = await eventService.getEvents();
      setEvents(result.events);
    } catch (err) {
      console.error('Error loading events:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' ||
                         (statusFilter === 'upcoming' && isEventUpcoming(event.date, event.time)) ||
                         (statusFilter === 'past' && !isEventUpcoming(event.date, event.time));
    return matchesSearch && matchesStatus;
  });

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const eventData = {
        ...formData,
        venue: {
          name: formData.venueName,
          address: formData.venueAddress,
          capacity: parseInt(formData.capacity)
        },
        totalTickets: parseInt(formData.capacity),
        price: parseFloat(formData.price),
        tags: formData.tags.split(',').map(tag => tag.trim()),
      };

      // Remove venueName and venueAddress from the data
      delete eventData.venueName;
      delete eventData.venueAddress;

      await eventService.createEvent(eventData);
      await loadEvents();
      setShowCreateModal(false);
      resetForm();
    } catch (err) {
      alert('Error creating event: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEditEvent = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const eventData = {
        ...formData,
        venue: {
          name: formData.venueName,
          address: formData.venueAddress,
          capacity: parseInt(formData.capacity)
        },
        totalTickets: parseInt(formData.capacity),
        price: parseFloat(formData.price),
        tags: formData.tags.split(',').map(tag => tag.trim()),
      };

      delete eventData.venueName;
      delete eventData.venueAddress;

      await eventService.updateEvent(selectedEvent.id, eventData);
      await loadEvents();
      setShowEditModal(false);
      setSelectedEvent(null);
      resetForm();
    } catch (err) {
      alert('Error updating event: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await eventService.deleteEvent(eventId);
        await loadEvents();
      } catch (err) {
        alert('Error deleting event: ' + err.message);
      }
    }
  };

  const handleSelectEvent = (eventId, checked) => {
    if (checked) {
      setSelectedEvents(prev => [...prev, eventId]);
    } else {
      setSelectedEvents(prev => prev.filter(id => id !== eventId));
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedEvents(filteredEvents.map(event => event.id));
    } else {
      setSelectedEvents([]);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedEvents.length === 0) return;

    const confirmMessage = `Are you sure you want to delete ${selectedEvents.length} event${selectedEvents.length > 1 ? 's' : ''}?`;
    if (!window.confirm(confirmMessage)) return;

    try {
      setSaving(true);
      await Promise.all(selectedEvents.map(eventId => eventService.deleteEvent(eventId)));
      setSelectedEvents([]);
      await loadEvents();
      alert(`Successfully deleted ${selectedEvents.length} event(s)`);
    } catch (err) {
      alert('Error deleting events: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleBulkExport = () => {
    if (selectedEvents.length === 0) return;

    const eventsToExport = events.filter(event => selectedEvents.includes(event.id));
    const csvContent = [
      ['Title', 'Category', 'Date', 'Location', 'Price', 'Capacity', 'Status'].join(','),
      ...eventsToExport.map(event => [
        `"${event.title}"`,
        event.category,
        event.date,
        `"${event.location}"`,
        event.price,
        event.totalTickets,
        isEventUpcoming(event.date, event.time) ? 'Upcoming' : 'Past'
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `events-export-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    alert(`Exported ${selectedEvents.length} event(s) to CSV`);
  };

  const handleBulkDuplicate = async () => {
    if (selectedEvents.length === 0) return;

    try {
      setSaving(true);
      const eventsToDuplicate = events.filter(event => selectedEvents.includes(event.id));

      await Promise.all(eventsToDuplicate.map(event => {
        const duplicatedEvent = {
          ...event,
          title: `${event.title} (Copy)`,
          id: undefined // Let the service generate new ID
        };
        return eventService.createEvent(duplicatedEvent);
      }));

      setSelectedEvents([]);
      await loadEvents();
      alert(`Successfully duplicated ${selectedEvents.length} event(s)`);
    } catch (err) {
      alert('Error duplicating events: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const openEditModal = (event) => {
    setSelectedEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      category: event.category,
      date: event.date.toISOString().split('T')[0],
      time: event.time,
      endTime: event.endTime || '',
      location: event.location,
      venueName: event.venue.name,
      venueAddress: event.venue.address,
      capacity: event.totalTickets.toString(),
      price: event.price.toString(),
      image: event.image,
      tags: event.tags.join(', '),
      organizer: event.organizer
    });
    setShowEditModal(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'technology',
      date: '',
      time: '',
      endTime: '',
      location: '',
      venueName: '',
      venueAddress: '',
      capacity: '',
      price: '',
      image: '',
      tags: '',
      organizer: ''
    });
  };

  const EventForm = ({ onSubmit, submitText }) => (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Event Title *
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description *
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category *
          </label>
          <select
            value={formData.category}
            onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          >
            <option value="technology">Technology</option>
            <option value="marketing">Marketing</option>
            <option value="design">Design</option>
            <option value="networking">Networking</option>
            <option value="business">Business</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Organizer *
          </label>
          <input
            type="text"
            value={formData.organizer}
            onChange={(e) => setFormData(prev => ({ ...prev, organizer: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date *
          </label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Start Time *
          </label>
          <input
            type="time"
            value={formData.time}
            onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            End Time
          </label>
          <input
            type="time"
            value={formData.endTime}
            onChange={(e) => setFormData(prev => ({ ...prev, endTime: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price ($)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={formData.price}
            onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location *
          </label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Venue Name *
          </label>
          <input
            type="text"
            value={formData.venueName}
            onChange={(e) => setFormData(prev => ({ ...prev, venueName: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Venue Address *
          </label>
          <input
            type="text"
            value={formData.venueAddress}
            onChange={(e) => setFormData(prev => ({ ...prev, venueAddress: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Capacity *
          </label>
          <input
            type="number"
            min="1"
            value={formData.capacity}
            onChange={(e) => setFormData(prev => ({ ...prev, capacity: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Image URL *
          </label>
          <input
            type="url"
            value={formData.image}
            onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tags (comma separated)
          </label>
          <input
            type="text"
            value={formData.tags}
            onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
            placeholder="e.g. Technology, AI, Conference"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setShowCreateModal(false);
            setShowEditModal(false);
            resetForm();
          }}
        >
          Cancel
        </Button>
        <Button type="submit" loading={saving}>
          {submitText}
        </Button>
      </div>
    </form>
  );

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Event Management</h1>
          <p className="text-gray-600">
            Create, edit, and manage your events
          </p>
        </div>

        <Button
          onClick={() => setShowTemplateModal(true)}
          icon={Plus}
          className="mt-4 lg:mt-0"
        >
          Create Event
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All Events</option>
            <option value="upcoming">Upcoming</option>
            <option value="past">Past Events</option>
          </select>
        </div>
      </Card>

      {/* Bulk Actions */}
      {selectedEvents.length > 0 && (
        <Card className="p-4 mb-6 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="font-medium text-blue-900">
                {selectedEvents.length} event{selectedEvents.length > 1 ? 's' : ''} selected
              </span>
              <Button
                variant="outline"
                size="small"
                onClick={() => setSelectedEvents([])}
              >
                Clear Selection
              </Button>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="small"
                onClick={handleBulkExport}
                icon={Download}
              >
                Export
              </Button>
              <Button
                variant="outline"
                size="small"
                onClick={handleBulkDuplicate}
                icon={Copy}
                disabled={saving}
              >
                Duplicate
              </Button>
              <Button
                variant="outline"
                size="small"
                onClick={handleBulkDelete}
                icon={Trash2}
                className="text-red-600 hover:text-red-700"
                disabled={saving}
              >
                Delete
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Events Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectedEvents.length === filteredEvents.length && filteredEvents.length > 0}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Event
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tickets
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredEvents.map((event) => {
                const isUpcoming = isEventUpcoming(event.date, event.time);
                const fillRate = ((event.totalTickets - event.availableTickets) / event.totalTickets * 100).toFixed(1);
                const isSelected = selectedEvents.includes(event.id);

                return (
                  <tr key={event.id} className={isSelected ? 'bg-blue-50' : ''}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => handleSelectEvent(event.id, e.target.checked)}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-gray-200 rounded-lg flex items-center justify-center mr-3">
                          <Calendar className="h-5 w-5 text-gray-600" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {event.title}
                          </div>
                          <div className="text-sm text-gray-500">
                            {event.category}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {formatDate(event.date)}
                      </div>
                      <div className="text-sm text-gray-500">
                        {event.time}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{event.location}</div>
                      <div className="text-sm text-gray-500">{event.venue.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {event.totalTickets - event.availableTickets}/{event.totalTickets}
                      </div>
                      <div className="text-sm text-gray-500">
                        {fillRate}% filled
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatPrice(event.price)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={isUpcoming ? 'primary' : 'secondary'}>
                        {isUpcoming ? 'Upcoming' : 'Past'}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <Button
                          variant="outline"
                          size="small"
                          onClick={() => openEditModal(event)}
                          icon={Edit}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="small"
                          onClick={() => handleDeleteEvent(event.id)}
                          icon={Trash2}
                          className="text-red-600 hover:text-red-700"
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No events found
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || statusFilter !== 'all'
                ? 'Try adjusting your search or filters.'
                : 'Create your first event to get started.'}
            </p>
            <Button onClick={() => setShowTemplateModal(true)} icon={Plus}>
              Create Event
            </Button>
          </div>
        )}
      </Card>

      {/* Template Selection Modal */}
      <Modal
        isOpen={showTemplateModal}
        onClose={() => setShowTemplateModal(false)}
        title="Choose Event Template"
        size="xl"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {eventTemplates.map(template => (
              <Card
                key={template.id}
                className="cursor-pointer hover:shadow-lg transition-shadow p-4"
                onClick={() => {
                  setSelectedTemplate(template);
                  setFormData({ ...template.defaultData });
                  setShowTemplateModal(false);
                  setShowCreateModal(true);
                }}
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Calendar className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{template.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                  <Badge variant="default">{template.category}</Badge>
                </div>
              </Card>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm text-gray-600 text-center mb-4">
              Don't see what you need? Start with a blank template.
            </p>
            <div className="flex justify-center">
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedTemplate(null);
                  resetForm();
                  setShowTemplateModal(false);
                  setShowCreateModal(true);
                }}
              >
                Create from Scratch
              </Button>
            </div>
          </div>
        </div>
      </Modal>

      {/* Create Event Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          resetForm();
        }}
        title={selectedTemplate ? `Create Event (${selectedTemplate.name})` : "Create New Event"}
        size="xl"
      >
        {selectedTemplate && (
          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-blue-600" />
                </div>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-800">
                  Using template: {selectedTemplate.name}
                </p>
                <p className="text-sm text-blue-700">
                  {selectedTemplate.description}
                </p>
              </div>
            </div>
          </div>
        )}
        <EventForm onSubmit={handleCreateEvent} submitText="Create Event" />
      </Modal>

      {/* Edit Event Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedEvent(null);
          resetForm();
        }}
        title="Edit Event"
        size="xl"
      >
        <EventForm onSubmit={handleEditEvent} submitText="Update Event" />
      </Modal>
    </div>
  );
};

export default EventManagement;
