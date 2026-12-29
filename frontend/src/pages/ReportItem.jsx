import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

function ReportItem() {
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  const handleCreateItem = async (formData) => {
    setSubmitting(true);
    setSuccessMessage('');
    try {
      const created = await createItem(formData);
      setSuccessMessage(`Report for "${created.itemName}" submitted successfully with status Open.`);
      setTimeout(() => {
        navigate(`/items/${created._id}`);
      }, 900);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>Report a Lost or Found Item</h1>
          <p className="subtitle">
            Provide clear details so other students can identify and claim the item quickly.
            All new reports start with status <strong>Open</strong>.
          </p>
        </div>
      </div>

      {successMessage && <div className="alert alert-success">{successMessage}</div>}

      <ItemForm onSubmit={handleCreateItem} submitting={submitting} />
    </section>
  );
}

export default ReportItem;
