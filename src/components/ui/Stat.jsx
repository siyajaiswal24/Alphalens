import React from 'react';

const Stat = ({ label, value }) => (
    <div className="bg-white/5 border border-white/5 rounded-xl p-3 text-center">
        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">{label}</p>
        <p className="text-sm font-bold text-white">{value ?? 'N/A'}</p>
    </div>
);

export default Stat;
