"use client";

import { useState } from 'react';
import { TrackingItem, TrackingStatus } from '@/types/tracking';
import { formatDate, getStatusColor, getStatusLabel } from '@/lib/utils';

interface TrackingCardProps {
  item: TrackingItem;
  onUpdate: (id: string, updates: Partial<TrackingItem>) => void;
  onDelete: (id: string) => void;
}

export default function TrackingCard({ item, onUpdate, onDelete }: TrackingCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const statuses: TrackingStatus[] = ['pending', 'in-transit', 'out-for-delivery', 'delivered', 'exception'];

  const handleStatusChange = (newStatus: TrackingStatus) => {
    onUpdate(item.id, { status: newStatus });
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this tracking item?')) {
      onDelete(item.id);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(item.status)}`}>
                {getStatusLabel(item.status)}
              </span>
              <span className="text-xs text-gray-500 font-medium">{item.carrier}</span>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-800 mb-1">{item.description}</h3>
            <p className="text-sm text-gray-600 font-mono">{item.trackingNumber}</p>
            
            {item.estimatedDelivery && (
              <p className="text-sm text-gray-500 mt-2">
                Est. Delivery: {new Date(item.estimatedDelivery).toLocaleDateString()}
              </p>
            )}
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title={isExpanded ? "Collapse" : "Expand"}
            >
              <svg className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <button
              onClick={handleDelete}
              className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-2">Update Status</label>
              <div className="flex flex-wrap gap-2">
                {statuses.map(status => (
                  <button
                    key={status}
                    onClick={() => handleStatusChange(status)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                      item.status === status
                        ? getStatusColor(status)
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {getStatusLabel(status)}
                  </button>
                ))}
              </div>
            </div>

            {item.notes && (
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Notes</label>
                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{item.notes}</p>
              </div>
            )}

            <div className="flex justify-between text-xs text-gray-500 pt-2">
              <span>Created: {formatDate(item.createdAt)}</span>
              <span>Updated: {formatDate(item.updatedAt)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
