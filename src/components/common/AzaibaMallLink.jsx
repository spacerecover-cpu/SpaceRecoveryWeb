import React from 'react';

const MAPS_URL = 'https://maps.app.goo.gl/PnMqmXqkryPkmNCP7';

export default function AzaibaMallLink({ children, className = '' }) {
  return (
    <a
      href={MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`text-inherit no-underline hover:underline hover:text-blue-500 transition-colors duration-200 ${className}`}
    >
      {children || 'Azaiba Mall'}
    </a>
  );
}