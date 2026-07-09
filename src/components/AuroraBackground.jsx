import React from 'react';
import './AuroraBackground.css';

const AuroraBackground = ({ children }) => {
  return (
    <div className="aurora-wrapper">
      <div className="aurora-background">
        <div className="aurora-blob aurora-blob-1"></div>
        <div className="aurora-blob aurora-blob-2"></div>
        <div className="aurora-blob aurora-blob-3"></div>
        <div className="aurora-blob aurora-blob-4"></div>
      </div>
      <div className="aurora-content">
        {children}
      </div>
    </div>
  );
};

export default AuroraBackground;
