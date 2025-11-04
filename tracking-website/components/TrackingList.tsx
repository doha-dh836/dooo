"use client";

import { TrackingItem } from '@/types/tracking';
import TrackingCard from './TrackingCard';

interface TrackingListProps {
  items: TrackingItem[];
  onUpdateItem: (id: string, updates: Partial<TrackingItem>) => void;
  onDeleteItem: (id: string) => void;
}

export default function TrackingList({ items, onUpdateItem, onDeleteItem }: TrackingListProps) {
  if (items.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-12 border border-gray-100 text-center">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No tracking items yet</h3>
        <p className="text-gray-500">Add your first tracking number to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-semibold text-gray-800">
          Tracking Items ({items.length})
        </h2>
      </div>
      
      <div className="space-y-4">
        {items.map(item => (
          <TrackingCard
            key={item.id}
            item={item}
            onUpdate={onUpdateItem}
            onDelete={onDeleteItem}
          />
        ))}
      </div>
    </div>
  );
}
