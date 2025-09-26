import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  User,
  UserX,
  UserCheck,
  Download,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  Users,
  MoreHorizontal,
  Eye,
  Ban,
  CheckCircle
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { eventService } from '../../services/eventService';
import { formatDate, formatPrice } from '../../utils/helpers';

// Mock user data - in a real app this would come from a user service API
const mockUsers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'attendee',
    status: 'active',
    joinDate: new Date('2024-01-15'),
    totalRegistrations: 3,
    totalSpent: 450,
    lastActive: new Date('2024-01-20'),
    phone: '+1 (555) 123-4567'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'attendee',
    status: 'active',
    joinDate: new Date('2024-01-10'),
    totalRegistrations: 5,
    totalSpent: 750,
    lastActive: new Date('2024-01-19'),
    phone: '+1 (555) 234-5678'
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'attendee',
    status: 'banned',
    joinDate: new Date('2024-01-05'),
    totalRegistrations: 1,
    totalSpent: 99,
    lastActive: new Date('2024-01-18'),
    phone: '+1 (555) 345-6789',
    banReason: 'Violation of terms'
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice@example.com',
    role: 'attendee',
    status: 'active',
    joinDate: new Date('2024-01-08'),
    totalRegistrations: 2,
    totalSpent: 299,
    lastActive: new Date('2024-01-21'),
    phone: '+1 (555) 456-7890'
  }
];

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserDetails, setShowUserDetails] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      // In a real app, this would call a user service API
      // For now, we'll use mock data and also get registration data
      const mockUserData = await Promise.all(
        mockUsers.map(async (user) => {
          try {
            const registrations = await eventService.getUserRegistrations();
            return { ...user, registrations };
          } catch {
            return { ...user, registrations: [] };
          }
        })
      );
      setUsers(mockUserData);
    } catch (err) {
      console.error('Error loading users:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUserAction = async (userId, action, reason = '') => {
    try {
      // In a real app, this would call a user management API
      const updatedUsers = users.map(user => {
        if (user.id === userId) {
          if (action === 'ban') {
            return { ...user, status: 'banned', banReason: reason };
          } else if (action === 'unban') {
            return { ...user, status: 'active', banReason: undefined };
          }
        }
        return user;
      });
      setUsers(updatedUsers);
      alert(`User ${action}ned successfully`);
    } catch (err) {
      alert(`Error ${action}ning user: ${err.message}`);
    }
  };

  const exportUserData = (format) => {
    // Simulate export functionality
    alert(`Exporting user data as ${format.toUpperCase()}...`);
  };

  const viewUserDetails = (user) => {
    setSelectedUser(user);
    setShowUserDetails(true);
  };

  const UserDetailsModal = ({ user, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">User Details</h2>
            <Button variant="ghost" onClick={onClose} icon={UserX} />
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* User Info */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Information</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <User className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.role}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-gray-400 mr-3" />
                  <p className="text-sm text-gray-900">{user.email}</p>
                </div>
                {user.phone && (
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-gray-400 mr-3" />
                    <p className="text-sm text-gray-900">{user.phone}</p>
                  </div>
                )}
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                  <p className="text-sm text-gray-900">
                    Joined {formatDate(user.joinDate)}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Status</span>
                  <Badge variant={user.status === 'active' ? 'success' : 'danger'}>
                    {user.status}
                  </Badge>
                </div>
                {user.banReason && (
                  <div className="mt-3 p-3 bg-red-50 rounded-lg">
                    <p className="text-sm text-red-800">
                      <strong>Ban Reason:</strong> {user.banReason}
                    </p>
                  </div>
                )}
              </div>
            </Card>

            {/* User Stats */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Activity Summary</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {user.totalRegistrations}
                  </div>
                  <div className="text-sm text-blue-800">Total Events</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {formatPrice(user.totalSpent)}
                  </div>
                  <div className="text-sm text-green-800">Total Spent</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {user.registrations?.length || 0}
                  </div>
                  <div className="text-sm text-purple-800">Active Registrations</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">
                    {formatDate(user.lastActive)}
                  </div>
                  <div className="text-sm text-orange-800">Last Active</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Registrations */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Registrations</h3>
            {user.registrations && user.registrations.length > 0 ? (
              <div className="space-y-4">
                {user.registrations.map((registration) => (
                  <div key={registration.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-gray-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">
                          {registration.event.title}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {formatDate(registration.event.date)} • {registration.event.location}
                        </p>
                        <p className="text-sm text-gray-500">
                          Booked on {formatDate(registration.registrationDate)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={registration.status === 'confirmed' ? 'success' : 'secondary'}>
                        {registration.status}
                      </Badge>
                      <p className="text-sm text-gray-600 mt-1">
                        {registration.tickets} ticket{registration.tickets > 1 ? 's' : ''} • {formatPrice(registration.totalAmount)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-center py-8">No event registrations found.</p>
            )}
          </Card>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            {user.status === 'active' ? (
              <Button
                variant="outline"
                onClick={() => {
                  const reason = prompt('Enter ban reason:');
                  if (reason) handleUserAction(user.id, 'ban', reason);
                }}
                icon={Ban}
                className="text-red-600 hover:text-red-700"
              >
                Ban User
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => handleUserAction(user.id, 'unban')}
                icon={CheckCircle}
                className="text-green-600 hover:text-green-700"
              >
                Unban User
              </Button>
            )}
            <Button onClick={onClose}>Close</Button>
          </div>
        </div>
      </div>
    </div>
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
          <p className="text-gray-600">
            Manage user accounts and monitor registrations
          </p>
        </div>

        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          <Button
            variant="outline"
            icon={Download}
            onClick={() => exportUserData('csv')}
          >
            Export Users
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{users.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <UserCheck className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Users</p>
              <p className="text-2xl font-bold text-gray-900">
                {users.filter(u => u.status === 'active').length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-lg">
              <UserX className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Banned Users</p>
              <p className="text-2xl font-bold text-gray-900">
                {users.filter(u => u.status === 'banned').length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatPrice(users.reduce((sum, user) => sum + user.totalSpent, 0))}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search users by name or email..."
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
            <option value="all">All Users</option>
            <option value="active">Active</option>
            <option value="banned">Banned</option>
          </select>
        </div>
      </Card>

      {/* Users Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Registrations
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Spent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Join Date
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                        <User className="h-5 w-5 text-primary-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {user.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={user.status === 'active' ? 'success' : 'danger'}>
                      {user.status}
                    </Badge>
                    {user.banReason && (
                      <div className="text-xs text-red-600 mt-1">
                        {user.banReason}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.totalRegistrations} events
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatPrice(user.totalSpent)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(user.joinDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="small"
                        onClick={() => viewUserDetails(user)}
                        icon={Eye}
                      >
                        View
                      </Button>
                      {user.status === 'active' ? (
                        <Button
                          variant="outline"
                          size="small"
                          onClick={() => {
                            const reason = prompt('Enter ban reason:');
                            if (reason) handleUserAction(user.id, 'ban', reason);
                          }}
                          icon={Ban}
                          className="text-red-600 hover:text-red-700"
                        >
                          Ban
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="small"
                          onClick={() => handleUserAction(user.id, 'unban')}
                          icon={CheckCircle}
                          className="text-green-600 hover:text-green-700"
                        >
                          Unban
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No users found
            </h3>
            <p className="text-gray-600">
              {searchTerm || statusFilter !== 'all'
                ? 'Try adjusting your search or filters.'
                : 'No users have registered yet.'}
            </p>
          </div>
        )}
      </Card>

      {/* User Details Modal */}
      {showUserDetails && selectedUser && (
        <UserDetailsModal
          user={selectedUser}
          onClose={() => {
            setShowUserDetails(false);
            setSelectedUser(null);
          }}
        />
      )}
    </div>
  );
};

export default UserManagement;
