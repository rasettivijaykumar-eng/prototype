import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Calendar, TrendingUp, Users, Clock } from 'lucide-react';

export function AnalyticsPage() {
  // Booking trends data
  const bookingTrends = [
    { date: 'Mon', bookings: 42, calls: 95 },
    { date: 'Tue', bookings: 38, calls: 87 },
    { date: 'Wed', bookings: 51, calls: 112 },
    { date: 'Thu', bookings: 47, calls: 128 },
    { date: 'Fri', bookings: 55, calls: 145 },
    { date: 'Sat', bookings: 28, calls: 62 },
    { date: 'Sun', bookings: 22, calls: 48 },
  ];

  // Appointment types data
  const appointmentTypes = [
    { name: 'Cardiology', value: 125, color: '#1dd1a1' },
    { name: 'Orthopedics', value: 98, color: '#3b82f6' },
    { name: 'Pediatrics', value: 87, color: '#8b5cf6' },
    { name: 'Neurology', value: 76, color: '#f59e0b' },
    { name: 'Other', value: 64, color: '#ec4899' },
  ];

  // Hospital distribution data
  const hospitalData = [
    { hospital: 'City General', bookings: 145 },
    { hospital: 'St. Mary Medical', bookings: 128 },
    { hospital: 'Metro Health', bookings: 112 },
    { hospital: 'University Hospital', bookings: 98 },
    { hospital: 'Regional Care', bookings: 87 },
  ];

  // Peak hours data
  const peakHours = [
    { hour: '8 AM', volume: 12 },
    { hour: '9 AM', volume: 28 },
    { hour: '10 AM', volume: 45 },
    { hour: '11 AM', volume: 52 },
    { hour: '12 PM', volume: 38 },
    { hour: '1 PM', volume: 42 },
    { hour: '2 PM', volume: 48 },
    { hour: '3 PM', volume: 55 },
    { hour: '4 PM', volume: 38 },
    { hour: '5 PM', volume: 22 },
  ];

  const stats = [
    { label: 'Avg. Booking Time', value: '2.5 min', icon: Clock, color: 'text-primary', bgColor: 'bg-primary/10' },
    { label: 'Success Rate', value: '94.2%', icon: TrendingUp, color: 'text-green-400', bgColor: 'bg-green-400/10' },
    { label: 'Total Patients', value: '1,247', icon: Users, color: 'text-blue-400', bgColor: 'bg-blue-400/10' },
    { label: 'This Month', value: '450', icon: Calendar, color: 'text-purple-400', bgColor: 'bg-purple-400/10' },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Analytics</h1>
        <p className="text-muted-foreground">Detailed insights into booking patterns and performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card rounded-xl p-6 border border-border shadow-lg">
            <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center mb-4`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <h3 className="text-3xl font-bold text-foreground mb-1">{stat.value}</h3>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Booking Trends */}
        <div className="bg-card rounded-xl p-6 border border-border shadow-lg">
          <h2 className="text-xl font-semibold text-foreground mb-6">Booking Trends (Last 7 Days)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={bookingTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#ffffff',
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="bookings" stroke="#1dd1a1" strokeWidth={2} name="Bookings" />
              <Line type="monotone" dataKey="calls" stroke="#3b82f6" strokeWidth={2} name="Calls" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Appointment Types */}
        <div className="bg-card rounded-xl p-6 border border-border shadow-lg">
          <h2 className="text-xl font-semibold text-foreground mb-6">Appointment Types</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={appointmentTypes}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {appointmentTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#ffffff',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Hospital Distribution */}
        <div className="bg-card rounded-xl p-6 border border-border shadow-lg">
          <h2 className="text-xl font-semibold text-foreground mb-6">Top Hospitals</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hospitalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="hospital" stroke="#94a3b8" angle={-15} textAnchor="end" height={80} />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#ffffff',
                }}
              />
              <Bar dataKey="bookings" fill="#1dd1a1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Peak Hours */}
        <div className="bg-card rounded-xl p-6 border border-border shadow-lg">
          <h2 className="text-xl font-semibold text-foreground mb-6">Peak Call Hours</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={peakHours}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="hour" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  color: '#ffffff',
                }}
              />
              <Bar dataKey="volume" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
