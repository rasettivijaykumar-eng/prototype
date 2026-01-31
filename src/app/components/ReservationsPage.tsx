import { useState } from 'react';
import { Search, Filter, Eye, CheckCircle, XCircle, Clock, Calendar, MapPin, Phone, Mail } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import * as Select from '@radix-ui/react-select';

interface Booking {
  id: string;
  patient: string;
  email: string;
  phone: string;
  hospital: string;
  department: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  bookedOn: string;
}

export function ReservationsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const bookings: Booking[] = [
    {
      id: 'BK001',
      patient: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 123-4567',
      hospital: 'City General Hospital',
      department: 'Cardiology',
      date: '2026-02-03',
      time: '10:00 AM',
      status: 'confirmed',
      bookedOn: '2026-01-28',
    },
    {
      id: 'BK002',
      patient: 'Michael Chen',
      email: 'mchen@email.com',
      phone: '+1 (555) 234-5678',
      hospital: 'St. Mary Medical Center',
      department: 'Orthopedics',
      date: '2026-02-03',
      time: '11:30 AM',
      status: 'confirmed',
      bookedOn: '2026-01-29',
    },
    {
      id: 'BK003',
      patient: 'Emily Rodriguez',
      email: 'emily.r@email.com',
      phone: '+1 (555) 345-6789',
      hospital: 'Metro Health Clinic',
      department: 'Pediatrics',
      date: '2026-02-03',
      time: '2:00 PM',
      status: 'pending',
      bookedOn: '2026-01-30',
    },
    {
      id: 'BK004',
      patient: 'David Kim',
      email: 'david.kim@email.com',
      phone: '+1 (555) 456-7890',
      hospital: 'University Hospital',
      department: 'Neurology',
      date: '2026-02-04',
      time: '3:15 PM',
      status: 'confirmed',
      bookedOn: '2026-01-30',
    },
    {
      id: 'BK005',
      patient: 'Jessica Williams',
      email: 'jwilliams@email.com',
      phone: '+1 (555) 567-8901',
      hospital: 'Regional Care Center',
      department: 'Dermatology',
      date: '2026-02-05',
      time: '9:30 AM',
      status: 'pending',
      bookedOn: '2026-01-31',
    },
    {
      id: 'BK006',
      patient: 'Robert Taylor',
      email: 'rtaylor@email.com',
      phone: '+1 (555) 678-9012',
      hospital: 'City General Hospital',
      department: 'Oncology',
      date: '2026-02-02',
      time: '1:45 PM',
      status: 'completed',
      bookedOn: '2026-01-25',
    },
    {
      id: 'BK007',
      patient: 'Amanda Martinez',
      email: 'amanda.m@email.com',
      phone: '+1 (555) 789-0123',
      hospital: 'St. Mary Medical Center',
      department: 'Cardiology',
      date: '2026-01-30',
      time: '4:00 PM',
      status: 'cancelled',
      bookedOn: '2026-01-26',
    },
  ];

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.hospital.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-400/10 text-green-400';
      case 'pending':
        return 'bg-yellow-400/10 text-yellow-400';
      case 'cancelled':
        return 'bg-red-400/10 text-red-400';
      case 'completed':
        return 'bg-blue-400/10 text-blue-400';
      default:
        return 'bg-gray-400/10 text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const handleViewDetails = (booking: Booking) => {
    setSelectedBooking(booking);
    setIsDetailModalOpen(true);
  };

  const handleUpdateStatus = (newStatus: 'confirmed' | 'pending' | 'cancelled' | 'completed') => {
    // In a real app, this would update the backend
    if (selectedBooking) {
      selectedBooking.status = newStatus;
      setIsDetailModalOpen(false);
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Reservations</h1>
        <p className="text-muted-foreground">Manage all hospital appointments and bookings</p>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-lg mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by patient, hospital, or booking ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-input-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="pl-11 pr-8 py-3 bg-input-background border border-input rounded-lg text-foreground appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all cursor-pointer min-w-[200px]"
            >
              <option value="all">All Status</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4 text-sm text-muted-foreground">
        Showing {filteredBookings.length} of {bookings.length} bookings
      </div>

      {/* Bookings Table */}
      <div className="bg-card rounded-xl border border-border shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Booking ID</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Patient</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Hospital</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Department</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Date & Time</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-b border-border last:border-0 hover:bg-background/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-primary">{booking.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">{booking.patient}</p>
                      <p className="text-xs text-muted-foreground">{booking.phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-foreground">{booking.hospital}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-foreground">{booking.department}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-foreground">{booking.date}</p>
                      <p className="text-xs text-muted-foreground">{booking.time}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${getStatusColor(
                        booking.status
                      )}`}
                    >
                      {getStatusIcon(booking.status)}
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleViewDetails(booking)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-all text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      <Dialog.Root open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card rounded-xl border border-border shadow-2xl p-8 w-full max-w-2xl z-50 max-h-[90vh] overflow-y-auto">
            {selectedBooking && (
              <>
                <Dialog.Title className="text-2xl font-bold text-foreground mb-6">
                  Booking Details
                </Dialog.Title>

                <div className="space-y-6">
                  {/* Booking ID and Status */}
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Booking ID</p>
                      <p className="text-xl font-semibold text-primary">{selectedBooking.id}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(
                        selectedBooking.status
                      )}`}
                    >
                      {getStatusIcon(selectedBooking.status)}
                      {selectedBooking.status.charAt(0).toUpperCase() + selectedBooking.status.slice(1)}
                    </span>
                  </div>

                  {/* Patient Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">Patient Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Patient Name</p>
                          <p className="text-foreground font-medium">{selectedBooking.patient}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-blue-400/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Phone className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Phone</p>
                          <p className="text-foreground font-medium">{selectedBooking.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-purple-400/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Mail className="w-5 h-5 text-purple-400" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Email</p>
                          <p className="text-foreground font-medium">{selectedBooking.email}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Appointment Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">Appointment Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-green-400/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-5 h-5 text-green-400" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Hospital</p>
                          <p className="text-foreground font-medium">{selectedBooking.hospital}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-yellow-400/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-5 h-5 text-yellow-400" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Department</p>
                          <p className="text-foreground font-medium">{selectedBooking.department}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Appointment Date</p>
                          <p className="text-foreground font-medium">{selectedBooking.date}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-blue-400/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Clock className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Time</p>
                          <p className="text-foreground font-medium">{selectedBooking.time}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Booking Metadata */}
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      Booked on: {selectedBooking.bookedOn}
                    </p>
                  </div>

                  {/* Status Update Actions */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">Update Status</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <button
                        onClick={() => handleUpdateStatus('confirmed')}
                        className="px-4 py-3 bg-green-400/10 hover:bg-green-400/20 text-green-400 rounded-lg transition-all text-sm font-medium"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => handleUpdateStatus('pending')}
                        className="px-4 py-3 bg-yellow-400/10 hover:bg-yellow-400/20 text-yellow-400 rounded-lg transition-all text-sm font-medium"
                      >
                        Set Pending
                      </button>
                      <button
                        onClick={() => handleUpdateStatus('completed')}
                        className="px-4 py-3 bg-blue-400/10 hover:bg-blue-400/20 text-blue-400 rounded-lg transition-all text-sm font-medium"
                      >
                        Complete
                      </button>
                      <button
                        onClick={() => handleUpdateStatus('cancelled')}
                        className="px-4 py-3 bg-red-400/10 hover:bg-red-400/20 text-red-400 rounded-lg transition-all text-sm font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>

                <Dialog.Close asChild>
                  <button className="mt-6 w-full py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-all">
                    Close
                  </button>
                </Dialog.Close>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
