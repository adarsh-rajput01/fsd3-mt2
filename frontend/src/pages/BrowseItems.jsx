import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ItemList from '../components/ItemList';
import { deleteItem, getItems } from '../services/item.service';

const REPORT_TYPES = ['All', 'Lost', 'Found'];
const CATEGORIES = ['All', 'Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'];

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [reportType, setReportType] = useState('All');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getItems({ search, reportType, category });
      setItems(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch items.');
    } finally {
      setLoading(false);
    }
  }, [search, reportType, category]);

  useEffect(() => {
    const timer = setTimeout(fetchItems, 200);
    return () => clearTimeout(timer);
  }, [fetchItems]);

  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(`Are you sure you want to delete the report for "${name}"?`);
    if (!confirmed) return;

    setDeletingId(id);
    setError('');
    try {
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete item report.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleClearFilters = () => {
    setSearch('');
    setReportType('All');
    setCategory('All');
  };

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>Browse Item Reports</h1>
          <p className="subtitle">
            Search by item name or filter by report type and category to find reported items.
          </p>
        </div>
        <Link to="/report" className="btn btn-primary">
          + Report Item
        </Link>
      </div>

      <div className="card filter-bar">
        <div className="filter-group filter-search">
          <label htmlFor="search-items">Search by item name</label>
          <input
            id="search-items"
            type="text"
            placeholder="Search items (e.g., laptop, keys, ID card)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="filter-type">Type</label>
          <select
            id="filter-type"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            {REPORT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type === 'All' ? 'All Types' : type}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>

        {(search || reportType !== 'All' || category !== 'All') && (
          <button
            type="button"
            className="btn btn-secondary filter-clear"
            onClick={handleClearFilters}
          >
            Clear
          </button>
        )}
      </div>

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={fetchItems}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="card loading-state">Loading item reports...</div>
      ) : (
        <>
          <p className="results-count">
            Showing <strong>{items.length}</strong> {items.length === 1 ? 'report' : 'reports'}
          </p>
          <ItemList items={items} onDelete={handleDelete} deletingId={deletingId} />
        </>
      )}
    </section>
  );
}

export default BrowseItems;
