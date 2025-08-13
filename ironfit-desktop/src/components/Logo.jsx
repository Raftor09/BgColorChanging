import React from 'react';

export default function Logo() {
  return (
    <header className="logo-bar">
      <svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="38" fill="#0781f4" opacity=".14"/>
        <rect x="8" y="30" width="14" height="20" rx="4" fill="#0781f4"/>
        <rect x="58" y="30" width="14" height="20" rx="4" fill="#0781f4"/>
        <rect x="21" y="25" width="38" height="30" rx="5" fill="#0074d9"/>
        <rect x="31" y="20" width="18" height="40" rx="5" fill="#069ed5"/>
      </svg>
      <div><h2 style={{ margin: '0 0 .25em 0', color: '#0781f4' }}>IronFit Gym Management</h2></div>
    </header>
  );
}