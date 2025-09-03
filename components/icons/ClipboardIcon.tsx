
import React from 'react';

export const ClipboardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5.25a2.25 2.25 0 012.25-2.25h1.5A2.25 2.25 0 0115 5.25v2.25a2.25 2.25 0 01-2.25 2.25h-1.5A2.25 2.25 0 019 7.5V5.25z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11.25a2.25 2.25 0 012.25-2.25h1.5a2.25 2.25 0 012.25 2.25v7.5A2.25 2.25 0 0118.75 21h-1.5a2.25 2.25 0 01-2.25-2.25v-7.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 11.25a2.25 2.25 0 012.25-2.25h1.5A2.25 2.25 0 019 11.25v7.5A2.25 2.25 0 016.75 21h-1.5A2.25 2.25 0 013 18.75v-7.5z" />
    </svg>
);
