import React from 'react';

export default function Modal({ children, onClose }) {
  return (
    <div className="modal-bg"><div className="modal-box">
      {children}
      <div style={{ textAlign: 'right', marginTop: 12 }}>
        <button onClick={onClose} style={{ padding: '.45em 1em' }}>Close</button>
      </div>
    </div></div>
  );
}