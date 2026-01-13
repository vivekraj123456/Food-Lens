
import React from 'react';

interface Props {
  label: string;
  value: number | undefined;
  unit: string;
  max: number;
  colorClass: string;
}

const NutrientBar: React.FC<Props> = ({ label, value, unit, max, colorClass }) => {
  const displayValue = value ?? 0;
  const percentage = Math.min((displayValue / max) * 100, 100);

  return (
    <div className="space-y-2.5">
      <div className="flex justify-between items-end">
        <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{label}</span>
        <span className="text-sm font-black text-zinc-900">{displayValue}<span className="text-[10px] text-zinc-400 ml-0.5">{unit}</span></span>
      </div>
      <div className="h-2.5 w-full bg-zinc-100 rounded-full overflow-hidden p-0.5">
        <div 
          className={`h-full ${colorClass} rounded-full transition-all duration-1000 ease-out shadow-sm`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default NutrientBar;
