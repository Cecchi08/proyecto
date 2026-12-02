import React from 'react';
import { STATUS_LABELS } from '../../data/projectData';

export function Badge({ status, label }) {
  return (
    <span className={`badge badge-${status}`}>
      {label || STATUS_LABELS[status] || status}
    </span>
  );
}

