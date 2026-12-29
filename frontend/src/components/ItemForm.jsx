import { useState } from 'react';

const REPORT_TYPES = ['Lost', 'Found'];
const CATEGORIES = ['Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'];

const getInitialState = () => ({
  itemName: '',
  description: '',
  reportType: 'Lost',
  category: 'Electronics',
  location: '',
  reportDate: new Date().toISOString().split('T')[0],
  studentName: '',
  rollNumber: '',
  contactEmail: '',
});

function ItemForm({ onSubmit, submitting = false }) {
  const [formData, setFormData] = useState(getInitialState);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.itemName.trim() ||
      !formData.description.trim() ||
      !formData.location.trim() ||
      !formData.reportDate ||
      !formData.studentName.trim() ||
      !formData.rollNumber.trim() ||
      !formData.contactEmail.trim()
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      await onSubmit({
        ...formData,
        itemName: formData.itemName.trim(),
        description: formData.description.trim(),
        location: formData.location.trim(),
        studentName: formData.studentName.trim(),
        rollNumber: formData.rollNumber.trim(),
        contactEmail: formData.contactEmail.trim(),
      });
      setFormData(getInitialState());
    } catch (err) {
      setError(err.message || 'Failed to submit report.');
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      {error && <div className="alert alert-error">{error}</div>}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="reportType">Report Type *</label>
          <select
            id="reportType"
            name="reportType"
            value={formData.reportType}
            onChange={handleChange}
            required
          >
            {REPORT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group form-span-2">
          <label htmlFor="itemName">Item Name *</label>
          <input
            id="itemName"
            name="itemName"
            type="text"
            placeholder="e.g., Blue HP Laptop Charger, Student ID Card"
            value={formData.itemName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group form-span-2">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            placeholder="Include color, brand, distinguishing marks, or any helpful details..."
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location *</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g., Central Library, Block B Room 204"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reportDate">Report Date *</label>
          <input
            id="reportDate"
            name="reportDate"
            type="date"
            value={formData.reportDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-section-divider form-span-2">
          <span>Reporter Contact Information</span>
        </div>

        <div className="form-group">
          <label htmlFor="studentName">Student Name *</label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            placeholder="Your full name"
            value={formData.studentName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number *</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            placeholder="e.g., 2500320100058"
            value={formData.rollNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group form-span-2">
          <label htmlFor="contactEmail">Contact Email *</label>
          <input
            id="contactEmail"
            name="contactEmail"
            type="email"
            placeholder="student@college.edu"
            value={formData.contactEmail}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setFormData(getInitialState());
            setError('');
          }}
          disabled={submitting}
        >
          Reset
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Report'}
        </button>
      </div>
    </form>
  );
}

export default ItemForm;
