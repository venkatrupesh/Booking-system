import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import './AdminDashboard.css';

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    fetchStats();
  }, [navigate]);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.get('http://localhost:5000/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        setStats(response.data.stats);
      }
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
      } else {
        toast.error('Failed to fetch stats');
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.get('http://localhost:5000/api/admin/bookings', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        setBookings(response.data.bookings);
      }
    } catch (error) {
      toast.error('Failed to fetch bookings');
    }
  };

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.get('http://localhost:5000/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        setUsers(response.data.users);
      }
    } catch (error) {
      toast.error('Failed to fetch users');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminEmail');
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'bookings' && bookings.length === 0) {
      fetchBookings();
    } else if (tab === 'users' && users.length === 0) {
      fetchUsers();
    }
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="admin-header">
        <div className="admin-header-content">
          <h1>👨‍💼 Admin Dashboard</h1>
          <div className="admin-header-actions">
            <span className="admin-email">{localStorage.getItem('adminEmail')}</span>
            <button onClick={handleLogout} className="btn btn-secondary">
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="admin-tabs">
        <button
          className={`admin-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => handleTabChange('dashboard')}
        >
          📊 Dashboard
        </button>
        <button
          className={`admin-tab ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => handleTabChange('bookings')}
        >
          🎫 Bookings
        </button>
        <button
          className={`admin-tab ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => handleTabChange('users')}
        >
          👥 Users
        </button>
      </div>

      {/* Content */}
      <div className="admin-content">
        {activeTab === 'dashboard' && stats && (
          <div className="dashboard-view">
            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">👥</div>
                <div className="stat-info">
                  <h3>{stats.total.users}</h3>
                  <p>Total Users</p>
                  <span className="stat-change">+{stats.today.users} today</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🎫</div>
                <div className="stat-info">
                  <h3>{stats.total.bookings}</h3>
                  <p>Total Bookings</p>
                  <span className="stat-change">+{stats.today.bookings} today</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <h3>₹{stats.total.revenue.toLocaleString()}</h3>
                  <p>Total Revenue</p>
                  <span className="stat-change">₹{stats.today.revenue.toLocaleString()} today</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🎉</div>
                <div className="stat-info">
                  <h3>{stats.total.events}</h3>
                  <p>Total Events</p>
                </div>
              </div>
            </div>

            {/* Period Stats */}
            <div className="period-stats">
              <div className="period-card">
                <h4>📅 This Week</h4>
                <p className="period-value">{stats.week.bookings} bookings</p>
                <p className="period-revenue">₹{stats.week.revenue.toLocaleString()}</p>
              </div>

              <div className="period-card">
                <h4>📆 This Month</h4>
                <p className="period-value">{stats.month.bookings} bookings</p>
                <p className="period-revenue">₹{stats.month.revenue.toLocaleString()}</p>
              </div>
            </div>

            {/* Booking Types */}
            <div className="booking-types">
              <h3>Booking Types Distribution</h3>
              <div className="types-grid">
                {stats.bookingTypes.map((type) => (
                  <div key={type._id} className="type-card">
                    <h4>{type._id || 'Unknown'}</h4>
                    <p className="type-count">{type.count} bookings</p>
                    <p className="type-revenue">₹{type.revenue.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="recent-bookings">
              <h3>Recent Bookings</h3>
              <div className="bookings-table">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>User</th>
                      <th>Type</th>
                      <th>Route</th>
                      <th>Amount</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentBookings.map((booking) => (
                      <tr key={booking._id}>
                        <td>#{booking._id.slice(-6)}</td>
                        <td>{booking.customerId?.name || 'N/A'}</td>
                        <td>{booking.bookingType}</td>
                        <td>{booking.from} → {booking.to}</td>
                        <td>₹{booking.totalAmount}</td>
                        <td>{new Date(booking.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="bookings-view">
            <h2>All Bookings</h2>
            {bookings.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: '#6b7280' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
                <h3 style={{ fontSize: '18px', marginBottom: '8px', color: '#374151' }}>No Bookings Yet</h3>
                <p>Bookings will appear here once users start making reservations.</p>
              </div>
            ) : (
              <div className="bookings-table">
                <table>
                  <thead>
                    <tr>
                      <th>Booking ID</th>
                      <th>User</th>
                      <th>Email</th>
                      <th>Type</th>
                      <th>From → To</th>
                      <th>Date</th>
                      <th>Seats</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking._id}>
                        <td>#{booking._id.slice(-8)}</td>
                        <td>{booking.customerId?.name || 'N/A'}</td>
                        <td>{booking.customerId?.email || 'N/A'}</td>
                        <td><span className="badge">{booking.bookingType}</span></td>
                        <td>{booking.from} → {booking.to}</td>
                        <td>{new Date(booking.journeyDate).toLocaleDateString()}</td>
                        <td>{booking.numberOfSeats}</td>
                        <td>₹{booking.totalAmount}</td>
                        <td><span className={`status ${booking.status}`}>{booking.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'users' && (
          <div className="users-view">
            <h2>All Users</h2>
            {users.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: '#6b7280' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>👥</div>
                <h3 style={{ fontSize: '18px', marginBottom: '8px', color: '#374151' }}>No Users Yet</h3>
                <p>Registered users will appear here.</p>
              </div>
            ) : (
              <div className="users-table">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Verified</th>
                      <th>Bookings</th>
                      <th>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.phone || 'N/A'}</td>
                        <td>
                          <span className={`badge ${user.isVerified ? 'verified' : 'unverified'}`}>
                            {user.isVerified ? '✓ Verified' : '✗ Unverified'}
                          </span>
                        </td>
                        <td>{user.bookingHistory?.length || 0}</td>
                        <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
