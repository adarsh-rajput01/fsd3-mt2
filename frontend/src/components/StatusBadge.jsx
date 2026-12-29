function StatusBadge({ value, variant = 'status' }) {
  const normalized = (value || '').toLowerCase();

  let badgeClass = 'badge';
  if (variant === 'type') {
    badgeClass += normalized === 'lost' ? ' badge-lost' : ' badge-found';
  } else {
    if (normalized === 'open') badgeClass += ' badge-open';
    else if (normalized === 'claimed') badgeClass += ' badge-claimed';
    else if (normalized === 'returned') badgeClass += ' badge-returned';
  }

  return <span className={badgeClass}>{value}</span>;
}

export default StatusBadge;
