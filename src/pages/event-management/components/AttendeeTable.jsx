import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AttendeeTable = ({ attendees, onBulkAction, onEditAttendee }) => {
  const [selectedAttendees, setSelectedAttendees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'registered', label: 'Registered' },
    { value: 'checked-in', label: 'Checked In' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const sortOptions = [
    { value: 'name', label: 'Name' },
    { value: 'email', label: 'Email' },
    { value: 'registrationDate', label: 'Registration Date' },
    { value: 'status', label: 'Status' }
  ];

  const filteredAttendees = attendees
    .filter(attendee => 
      attendee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      attendee.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(attendee => statusFilter === 'all' || attendee.status === statusFilter)
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'email') return a.email.localeCompare(b.email);
      if (sortBy === 'registrationDate') return new Date(b.registrationDate) - new Date(a.registrationDate);
      if (sortBy === 'status') return a.status.localeCompare(b.status);
      return 0;
    });

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedAttendees(filteredAttendees.map(a => a.id));
    } else {
      setSelectedAttendees([]);
    }
  };

  const handleSelectAttendee = (attendeeId, checked) => {
    if (checked) {
      setSelectedAttendees([...selectedAttendees, attendeeId]);
    } else {
      setSelectedAttendees(selectedAttendees.filter(id => id !== attendeeId));
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'registered': { color: 'bg-blue-100 text-blue-800', label: 'Registered' },
      'checked-in': { color: 'bg-green-100 text-green-800', label: 'Checked In' },
      'cancelled': { color: 'bg-red-100 text-red-800', label: 'Cancelled' }
    };

    const config = statusConfig[status] || statusConfig.registered;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg card-shadow">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <h3 className="text-lg font-semibold text-foreground">Attendees ({filteredAttendees.length})</h3>
          
          {/* Filters */}
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <Input
              type="search"
              placeholder="Search attendees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-64"
            />
            <Select
              options={statusOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              className="w-full sm:w-40"
            />
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={setSortBy}
              className="w-full sm:w-40"
            />
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedAttendees.length > 0 && (
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">
                {selectedAttendees.length} attendee(s) selected
              </span>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Mail"
                  onClick={() => onBulkAction('email', selectedAttendees)}
                >
                  Send Email
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="UserCheck"
                  onClick={() => onBulkAction('checkin', selectedAttendees)}
                >
                  Check In
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  iconName="UserX"
                  onClick={() => onBulkAction('cancel', selectedAttendees)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="w-12 p-4">
                <input
                  type="checkbox"
                  checked={selectedAttendees.length === filteredAttendees.length && filteredAttendees.length > 0}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="rounded border-border"
                />
              </th>
              <th className="text-left p-4 font-medium text-foreground">Name</th>
              <th className="text-left p-4 font-medium text-foreground">Email</th>
              <th className="text-left p-4 font-medium text-foreground">Status</th>
              <th className="text-left p-4 font-medium text-foreground">Registration Date</th>
              <th className="text-left p-4 font-medium text-foreground">Ticket Type</th>
              <th className="w-24 p-4 font-medium text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAttendees.map((attendee) => (
              <tr key={attendee.id} className="border-t border-border hover:bg-muted/30">
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedAttendees.includes(attendee.id)}
                    onChange={(e) => handleSelectAttendee(attendee.id, e.target.checked)}
                    className="rounded border-border"
                  />
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-white">
                        {attendee.name.charAt(0)}
                      </span>
                    </div>
                    <span className="font-medium text-foreground">{attendee.name}</span>
                  </div>
                </td>
                <td className="p-4 text-muted-foreground">{attendee.email}</td>
                <td className="p-4">{getStatusBadge(attendee.status)}</td>
                <td className="p-4 text-muted-foreground">
                  {new Date(attendee.registrationDate).toLocaleDateString()}
                </td>
                <td className="p-4 text-muted-foreground">{attendee.ticketType}</td>
                <td className="p-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="MoreHorizontal"
                    onClick={() => onEditAttendee(attendee)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredAttendees.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No attendees found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default AttendeeTable;