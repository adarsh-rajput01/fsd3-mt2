import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import { deleteItem, getItemById, updateItem } from '../services/item.service';

const formatDateTime = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('Open');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const fetchItem = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getItemById(id);
        setItem(data);
        setSelectedStatus(data.status);
      } catch (err) {
        setError(err.message || 'Could not load item details.');
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  const handleStatusUpdate = async (newStatus) => {
    if (!item || newStatus === item.status) return;
    setUpdating(true);
    setError('');
    setFeedback('');
    try {
      const updated = await updateItem(item._id, { status: newStatus });
      setItem(updated);
      setSelectedStatus(updated.status);
      setFeedback(`Status updated to "${updated.status}".`);
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!item) return;
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${item.itemName}"?`
    );
    if (!confirmed) return;

    setDeleting(true);
    setError('');
    try {
      await deleteItem(item._id);
      navigate('/browse');
    } catch (err) {
      setError(err.message || 'Failed to delete item report.');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <section className="page-section">
        <div className="card loading-state">Loading item details...</div>
      </section>
    );
  }

  if (error && !item) {
    return (
      <section className="page-section">
        <div className="alert alert-error">{error}</div>
        <Link to="/browse" className="btn btn-secondary">
          &larr; Back to Browse Items
        </Link>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="breadcrumb">
        <Link to="/browse" className="text-link">
          &larr; Back to Browse Items
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {feedback && <div className="alert alert-success">{feedback}</div>}

      <div className="details-layout">
        <article className="card details-main">
          <div className="item-card-top">
            <div className="badge-group">
              <StatusBadge value={item.reportType} variant="type" />
              <StatusBadge value={item.status} variant="status" />
            </div>
            <span className="item-category">{item.category}</span>
          </div>

          <h1 className="details-title">{item.itemName}</h1>
          <p className="details-description">{item.description}</p>

          <dl className="details-grid">
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>Report Date</dt>
              <dd>{formatDateTime(item.reportDate)}</dd>
            </div>
            <div>
              <dt>Student Name</dt>
              <dd>{item.studentName}</dd>
            </div>
            <div>
              <dt>Roll Number</dt>
              <dd>{item.rollNumber}</dd>
            </div>
            <div className="details-span-2">
              <dt>Contact Email</dt>
              <dd>
                <a href={`mailto:${item.contactEmail}`} className="text-link">
                  {item.contactEmail}
                </a>
              </dd>
            </div>
          </dl>
        </article>

        <aside className="card details-sidebar">
          <h2>Manage Status</h2>
          <p className="muted-text">
            Update the item report status when it has been claimed or returned to the owner.
          </p>

          <div className="quick-status-actions">
            <button
              type="button"
              className="btn btn-amber"
              disabled={updating || item.status === 'Claimed'}
              onClick={() => handleStatusUpdate('Claimed')}
            >
              Mark as Claimed
            </button>
            <button
              type="button"
              className="btn btn-success"
              disabled={updating || item.status === 'Returned'}
              onClick={() => handleStatusUpdate('Returned')}
            >
              Mark as Returned
            </button>
          </div>

          <div className="status-select-box">
            <label htmlFor="status-select">Or choose any status:</label>
            <div className="status-select-row">
              <select
                id="status-select"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                disabled={updating}
              >
                <option value="Open">Open</option>
                <option value="Claimed">Claimed</option>
                <option value="Returned">Returned</option>
              </select>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={updating || selectedStatus === item.status}
                onClick={() => handleStatusUpdate(selectedStatus)}
              >
                {updating ? 'Saving...' : 'Update'}
              </button>
            </div>
          </div>

          <hr className="sidebar-divider" />

          <button
            type="button"
            className="btn btn-danger btn-block"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete Report'}
          </button>
        </aside>
      </div>
    </section>
  );
}

export default ItemDetails;
