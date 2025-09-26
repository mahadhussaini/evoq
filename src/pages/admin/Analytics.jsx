import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ComposedChart
} from 'recharts';
import {
  Calendar,
  Users,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Download,
  Filter,
  FileText,
  FileSpreadsheet,
  BarChart3
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { formatPrice } from '../../utils/helpers';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  // Mock data - in a real app this would come from an analytics API
  const revenueData = [
    { month: 'Jan', revenue: 12500, events: 8, attendees: 250, avgTicketPrice: 50 },
    { month: 'Feb', revenue: 15200, events: 12, attendees: 320, avgTicketPrice: 47 },
    { month: 'Mar', revenue: 18700, events: 15, attendees: 410, avgTicketPrice: 46 },
    { month: 'Apr', revenue: 22100, events: 18, attendees: 480, avgTicketPrice: 46 },
    { month: 'May', revenue: 26300, events: 22, attendees: 570, avgTicketPrice: 46 },
    { month: 'Jun', revenue: 29800, events: 25, attendees: 650, avgTicketPrice: 46 },
  ];

  const eventCategoryData = [
    { name: 'Technology', value: 35, events: 12, revenue: 15400, color: '#3B82F6' },
    { name: 'Marketing', value: 25, events: 8, revenue: 11200, color: '#10B981' },
    { name: 'Design', value: 20, events: 6, revenue: 8900, color: '#F59E0B' },
    { name: 'Networking', value: 12, events: 4, revenue: 5600, color: '#EF4444' },
    { name: 'Business', value: 8, events: 3, revenue: 4200, color: '#8B5CF6' },
  ];

  const attendanceData = [
    { name: 'Tech Conference 2025', attendees: 150, capacity: 200, revenue: 4500 },
    { name: 'Digital Marketing Summit', attendees: 85, capacity: 120, revenue: 3400 },
    { name: 'Design Workshop', attendees: 25, capacity: 30, revenue: 1250 },
    { name: 'Startup Networking', attendees: 45, capacity: 60, revenue: 0 },
  ];

  const performanceMetrics = {
    totalRevenue: 124600,
    totalEvents: 53,
    totalAttendees: 2280,
    averageTicketPrice: 54.65,
    conversionRate: 68.5,
    retentionRate: 72.3,
    growthRate: 18.7,
  };

  const exportData = (format) => {
    // Simulate export functionality
    alert(`Exporting data as ${format.toUpperCase()}...`);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
          <p className="text-gray-600">
            Comprehensive insights into your event performance
          </p>
        </div>

        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="1month">Last Month</option>
            <option value="3months">Last 3 Months</option>
            <option value="6months">Last 6 Months</option>
            <option value="1year">Last Year</option>
          </select>

          <Button
            variant="outline"
            icon={Download}
            onClick={() => exportData('csv')}
          >
            Export
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatPrice(performanceMetrics.totalRevenue)}
              </p>
              <div className="flex items-center mt-1">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">
                  +{performanceMetrics.growthRate}%
                </span>
              </div>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Events</p>
              <p className="text-2xl font-bold text-gray-900">
                {performanceMetrics.totalEvents}
              </p>
              <div className="flex items-center mt-1">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+12%</span>
              </div>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Attendees</p>
              <p className="text-2xl font-bold text-gray-900">
                {performanceMetrics.totalAttendees.toLocaleString()}
              </p>
              <div className="flex items-center mt-1">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+8%</span>
              </div>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Ticket Price</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatPrice(performanceMetrics.averageTicketPrice)}
              </p>
              <div className="flex items-center mt-1">
                <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                <span className="text-sm text-red-600">-2%</span>
              </div>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Revenue and Events Trend */}
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Revenue & Events Trend</h3>
              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="text-sm border border-gray-300 rounded px-2 py-1"
              >
                <option value="revenue">Revenue</option>
                <option value="events">Events</option>
                <option value="attendees">Attendees</option>
              </select>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip
                    formatter={(value, name) => [
                      name === 'revenue' ? formatPrice(value) : value,
                      name === 'revenue' ? 'Revenue' : name === 'events' ? 'Events' : 'Attendees'
                    ]}
                  />
                  <Bar yAxisId="right" dataKey="events" fill="#3B82F6" name="events" />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10B981"
                    strokeWidth={3}
                    name="revenue"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        {/* Event Categories */}
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue by Category</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={eventCategoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {eventCategoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>
      </div>

      {/* Event Performance Table */}
      <Card className="mb-8">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Events</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Event Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Attendees
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Capacity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fill Rate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Revenue
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {attendanceData.map((event, index) => {
                  const fillRate = ((event.attendees / event.capacity) * 100).toFixed(1);
                  return (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {event.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {event.attendees}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {event.capacity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                            <div
                              className="bg-primary-600 h-2 rounded-full"
                              style={{ width: `${fillRate}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-900">{fillRate}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {formatPrice(event.revenue)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Conversion Metrics</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Conversion Rate</span>
              <span className="font-medium">{performanceMetrics.conversionRate}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Page Views</span>
              <span className="font-medium">12,450</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Unique Visitors</span>
              <span className="font-medium">8,920</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Bounce Rate</span>
              <span className="font-medium">24.5%</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">User Engagement</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Avg Session Duration</span>
              <span className="font-medium">4m 32s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Pages per Session</span>
              <span className="font-medium">3.2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Return Visitors</span>
              <span className="font-medium">68%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Mobile Users</span>
              <span className="font-medium">72%</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Geographic Distribution</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">United States</span>
              <span className="font-medium">45%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Europe</span>
              <span className="font-medium">28%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Asia Pacific</span>
              <span className="font-medium">18%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Other</span>
              <span className="font-medium">9%</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Export Section */}
      <Card className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Export Analytics Data</h3>
            <p className="text-gray-600">Download your analytics data in various formats for further analysis.</p>
          </div>
          <BarChart3 className="h-8 w-8 text-primary-600" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button
            variant="outline"
            onClick={() => exportAnalyticsData('events')}
            icon={FileSpreadsheet}
            className="flex-col h-auto p-4"
          >
            <span className="font-semibold">Events Data</span>
            <span className="text-sm text-gray-600">CSV format</span>
          </Button>

          <Button
            variant="outline"
            onClick={() => exportAnalyticsData('revenue')}
            icon={FileSpreadsheet}
            className="flex-col h-auto p-4"
          >
            <span className="font-semibold">Revenue Data</span>
            <span className="text-sm text-gray-600">CSV format</span>
          </Button>

          <Button
            variant="outline"
            onClick={() => exportAnalyticsData('attendance')}
            icon={FileSpreadsheet}
            className="flex-col h-auto p-4"
          >
            <span className="font-semibold">Attendance Data</span>
            <span className="text-sm text-gray-600">CSV format</span>
          </Button>

          <Button
            variant="outline"
            onClick={() => exportAnalyticsData('full-report')}
            icon={FileText}
            className="flex-col h-auto p-4"
          >
            <span className="font-semibold">Full Report</span>
            <span className="text-sm text-gray-600">JSON format</span>
          </Button>
        </div>

        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <div className="flex">
            <Download className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
            <div>
              <h4 className="text-sm font-medium text-blue-800">Data Export</h4>
              <p className="text-sm text-blue-700 mt-1">
                Exported files include comprehensive analytics data for external analysis and reporting.
                Files are generated on-demand and include the current date in the filename.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

const exportData = (data, filename, format = 'csv') => {
  let content = '';
  let mimeType = '';
  let extension = '';

  if (format === 'csv') {
    if (Array.isArray(data) && data.length > 0) {
      content = [
        Object.keys(data[0]).join(','),
        ...data.map(row => Object.values(row).map(value =>
          typeof value === 'string' && value.includes(',') ? `"${value}"` : value
        ).join(','))
      ].join('\n');
    }
    mimeType = 'text/csv';
    extension = 'csv';
  } else if (format === 'json') {
    content = JSON.stringify(data, null, 2);
    mimeType = 'application/json';
    extension = 'json';
  }

  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.${extension}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

const exportAnalyticsData = (type) => {
  const timestamp = new Date().toISOString().split('T')[0];

  // Mock data for export (in a real app, this would come from the analytics state)
  const mockEvents = [
    { id: 1, title: 'Tech Conference 2025', category: 'technology', date: '2025-01-15', location: 'Convention Center', organizer: 'TechEvents Inc.', price: 199, capacity: 500, sold: 450, revenue: 89550 },
    { id: 2, title: 'Business Workshop', category: 'business', date: '2025-01-20', location: 'Business Center', organizer: 'Business Excellence Group', price: 149, capacity: 50, sold: 45, revenue: 6705 },
    { id: 3, title: 'UX/UI Design Seminar', category: 'design', date: '2025-01-25', location: 'Design Studio', organizer: 'Design Institute', price: 89, capacity: 75, sold: 60, revenue: 5340 },
  ];

  const mockRevenueData = [
    { month: 'Jan 2025', revenue: 25000, events: 15, tickets: 450 },
    { month: 'Feb 2025', revenue: 32000, events: 18, tickets: 520 },
    { month: 'Mar 2025', revenue: 28000, events: 16, tickets: 480 },
  ];

  const mockAttendanceData = [
    { category: 'Technology', attendance: 1250, percentage: 35 },
    { category: 'Business', attendance: 980, percentage: 27 },
    { category: 'Design', attendance: 720, percentage: 20 },
    { category: 'Networking', attendance: 650, percentage: 18 },
  ];

  switch (type) {
    case 'events':
      exportData(mockEvents, `events-analytics-${timestamp}`, 'csv');
      break;

    case 'revenue':
      exportData(mockRevenueData, `revenue-analytics-${timestamp}`, 'csv');
      break;

    case 'attendance':
      exportData(mockAttendanceData, `attendance-analytics-${timestamp}`, 'csv');
      break;

    case 'full-report': {
      const fullReport = {
        generatedAt: new Date().toISOString(),
        summary: {
          totalEvents: mockEvents.length,
          totalRevenue: mockEvents.reduce((sum, event) => sum + event.revenue, 0),
          totalTicketsSold: mockEvents.reduce((sum, event) => sum + event.sold, 0),
          averageTicketPrice: mockEvents.reduce((sum, event) => sum + event.revenue, 0) /
            mockEvents.reduce((sum, event) => sum + event.sold, 0) || 1
        },
        events: mockEvents,
        monthlyData: mockRevenueData,
        categoryData: mockAttendanceData
      };
      exportData([fullReport], `full-analytics-report-${timestamp}`, 'json');
      break;
    }

    default:
      break;
  }
};

export default Analytics;
