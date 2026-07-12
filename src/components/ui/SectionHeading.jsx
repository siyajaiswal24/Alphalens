import React from 'react';

const SectionHeading = ({ icon: Icon, title, subtitle }) => (
    <div className="mb-6 flex items-center gap-3">
        {Icon && (
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400">
                <Icon size={20} />
            </div>
        )}
        <div>
            <h2 className="text-xl font-bold text-white tracking-tight">{title}</h2>
            {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
        </div>
    </div>
);

export default SectionHeading;
