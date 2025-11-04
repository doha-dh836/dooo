"use client";

import { useState } from 'react';
import { TrackingItem, TrackingFormData } from '@/types/tracking';
import { generateId } from '@/lib/utils';

interface TrackingFormProps {
  onAddItem: (item: TrackingItem) => void;
}

export default function TrackingForm({ onAddItem }: TrackingFormProps) {
  const [formData, setFormData] = useState<TrackingFormData>({
    trackingNumber: '',
    carrier: '',
    description: '',
    estimatedDelivery: '',
    notes: '',
  });

  const carriers = [
    'UPS',
    'FedEx',
    'USPS',
    'DHL',
    'Amazon',
    'Other',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.trackingNumber || !formData.carrier || !formData.description) {
      alert('Please fill in all required fields');
      return;
    }

    const newItem: TrackingItem = {
      id: generateId(),
      trackingNumber: formData.trackingNumber,
      carrier: formData.carrier,
      description: formData.description,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedDelivery: formData.estimatedDelivery || undefined,
      notes: formData.notes || undefined,
    };

    onAddItem(newItem);
    
    setFormData({
      trackingNumber: '',
      carrier: '',
      description: '',
      estimatedDelivery: '',
      notes: '',
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Add New Tracking</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="trackingNumber" className="block text-sm font-medium text-gray-700 mb-1">
            Tracking Number <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="trackingNumber"
            value={formData.trackingNumber}
            onChange={(e) => setFormData({ ...formData, trackingNumber: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            placeholder="Enter tracking number"
          />
        </div>

        <div>
          <label htmlFor="carrier" className="block text-sm font-medium text-gray-700 mb-1">
            Carrier <span className="text-red-500">*</span>
          </label>
          <select
            id="carrier"
            value={formData.carrier}
            onChange={(e) => setFormData({ ...formData, carrier: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
          >
            <option value="">Select carrier</option>
            {carriers.map(carrier => (
              <option key={carrier} value={carrier}>{carrier}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            placeholder="e.g., New laptop"
          />
        </div>

        <div>
          <label htmlFor="estimatedDelivery" className="block text-sm font-medium text-gray-700 mb-1">
            Estimated Delivery
          </label>
          <input
            type="date"
            id="estimatedDelivery"
            value={formData.estimatedDelivery}
            onChange={(e) => setFormData({ ...formData, estimatedDelivery: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
            Notes
          </label>
          <textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
            placeholder="Additional notes..."
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg"
        >
          Add Tracking
        </button>
      </form>
    </div>
  );
}
