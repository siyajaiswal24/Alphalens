import React from 'react';

const Card = ({ children, className = "" }) => (
    <div className={`glass-card rounded-2xl border border-white/10 p-6 ${className}`}>
        {children}
    </div>
);

export default Card;
