import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';
import { getItems } from '../services/item.service';
import StatusBadge from '../components/StatusBadge';

function Dashboard() {
  const [stats, setStats] = useState({
    totalReports: 0,
    totalLost: 0,
    totalFound: 0,
    totalOpen: 0,
    totalReturned: 0,
  });
  const [recentItems, setRecentItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');
    try {
      const [statsData, itemsData] = await Promise.all([getDashboardStats(), getItems()]);
      setStats(statsData);
      setRecentItems(itemsData.slice(0, 5));
    } catch (err) {
      setError(err.message || 'Unable to connect to backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const statCards = [
    { label: 'Total Reports', value: stats.totalReports, accent: 'accent-blue' },
    { label: 'Lost Items', value: stats.totalLost, accent: 'accent-red' },
    { label: 'Found Items', value: stats.totalFound, accent: 'accent-green' },
    { label: 'Open Reports', value: stats.totalOpen, accent: 'accent-amber' },
    { label: 'Returned Items', value: stats.totalReturned, accent: 'accent-teal' },
  ];

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>Campus Lost &amp; Found Dashboard</h1>
          <p className="subtitle">
            Track reported items, monitor open cases, and help reunite belongings with their owners.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/browse" className="btn btn-secondary">
            Browse All Items
          </Link>
          <Link to="/report" className="btn btn-primary">
            + Report Item
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={loadDashboard}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="card loading-state">Loading dashboard statistics...</div>
      ) : (
        <>
          <div className="stats-grid">
            {statCards.map((card) => (
              <div key={card.label} className={`card stat-card ${card.accent}`}>
                <span className="stat-label">{card.label}</span>
                <span className="stat-value">{card.value}</span>
              </div>
            ))}
          </div>

          <div className="card recent-section">
            <div className="section-head">
              <h2>Recent Reports</h2>
              <Link to="/browse" className="text-link">
                View all &rarr;
              </Link>
            </div>

            {recentItems.length === 0 ? (
              <p className="muted-text">
                No reports submitted yet.{' '}
                <Link to="/report" className="text-link">
                  Be the first to report an item.
                </Link>
              </p>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Type</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentItems.map((item) => (
                      <tr key={item._id}>
                        <td className="font-medium">{item.itemName}</td>
                        <td>
                          <StatusBadge value={item.reportType} variant="type" />
                        </td>
                        <td>{item.category}</td>
                        <td>{item.location}</td>
                        <td>
                          <StatusBadge value={item.status} variant="status" />
                        </td>
                        <td>
                          <Link to={`/items/${item._id}`} className="text-link">
                            Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
