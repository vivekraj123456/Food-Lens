
import React from 'react';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = "" }) => (
  <div className={`shimmer bg-zinc-100 rounded-2xl ${className}`} />
);

export const ProductCardSkeleton: React.FC = () => (
  <div className="flex flex-col gap-6 bg-white rounded-[2.5rem] p-3 border border-zinc-50">
    <Skeleton className="aspect-[4/5] rounded-[2rem]" />
    <div className="px-3 pb-4 space-y-4">
      <Skeleton className="h-2.5 w-20" />
      <div className="space-y-2">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-2/3" />
      </div>
      <Skeleton className="h-12 w-full rounded-2xl mt-4" />
    </div>
  </div>
);

export const FilterSkeleton: React.FC = () => (
  <div className="flex gap-4 w-full sm:w-auto overflow-hidden">
    {[1, 2, 3].map((i) => (
      <Skeleton key={i} className="h-12 w-24 sm:w-28 rounded-2xl flex-shrink-0" />
    ))}
  </div>
);

export const CategorySkeleton: React.FC = () => (
  <div className="flex bg-zinc-100 p-1.5 rounded-2xl border border-zinc-200/50 w-full sm:w-auto">
    <Skeleton className="h-8 w-24 rounded-xl mx-2" />
    <div className="w-px bg-zinc-200 my-2 mx-2"></div>
    <Skeleton className="h-8 w-24 rounded-xl mx-2" />
  </div>
);

export const ProductDetailSkeleton: React.FC = () => (
  <div className="max-w-screen-2xl mx-auto px-4 sm:px-12 lg:px-16 animate-pulse">
    <Skeleton className="h-6 w-24 mb-12" />
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
      <div className="lg:col-span-5">
        <Skeleton className="aspect-square rounded-[3rem] w-full" />
      </div>
      <div className="lg:col-span-7 space-y-12">
        <div className="space-y-6">
          <div className="flex gap-4">
            <Skeleton className="h-12 w-12 rounded-xl" />
            <Skeleton className="h-12 w-48 rounded-xl" />
          </div>
          <Skeleton className="h-20 w-full rounded-2xl" />
          <div className="flex gap-2">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-8 w-24 rounded-full" />)}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
          <div className="space-y-8">
            <Skeleton className="h-4 w-1/2" />
            {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-12 w-full" />)}
          </div>
          <div className="space-y-8">
            <Skeleton className="h-4 w-1/2" />
            {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-12 w-full" />)}
          </div>
        </div>
      </div>
    </div>
  </div>
);
