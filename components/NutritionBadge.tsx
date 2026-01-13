
import React from 'react';

interface Props {
  grade?: string;
}

const NutritionBadge: React.FC<Props> = ({ grade }) => {
  if (!grade) return null;

  const colors: Record<string, string> = {
    a: 'bg-emerald-500 shadow-emerald-200',
    b: 'bg-lime-500 shadow-lime-100',
    c: 'bg-amber-400 shadow-amber-100',
    d: 'bg-orange-500 shadow-orange-100',
    e: 'bg-rose-600 shadow-rose-200',
  };

  const bg = colors[grade.toLowerCase()] || 'bg-zinc-400 shadow-zinc-100';

  return (
    <div className={`${bg} text-white font-black w-9 h-9 rounded-xl flex items-center justify-center uppercase shadow-lg text-sm border-2 border-white/20`}>
      {grade}
    </div>
  );
};

export default NutritionBadge;
