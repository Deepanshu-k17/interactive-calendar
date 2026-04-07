import React from 'react';
import { format } from 'date-fns';

interface HeroProps {
  currentMonth: Date;
}

export default function HeroSection({ currentMonth }: HeroProps) {
  return (
    <div className="h-64 md:h-1/2 relative overflow-hidden group border-b md:border-b-0 md:border-r border-gray-800">
      <img 
        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000" 
        alt="Mountain Climber" 
        className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
      <div className="absolute bottom-6 left-6 text-white">
        <p className="text-xs font-bold tracking-[0.3em] text-blue-400 mb-1">ADVENTURE AWAITS</p>
        <h3 className="text-2xl font-black italic uppercase">{format(currentMonth, 'yyyy')}</h3>
      </div>
    </div>
  );
}