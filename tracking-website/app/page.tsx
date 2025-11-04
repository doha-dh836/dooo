"use client";

import { useState, useEffect } from 'react';
import { TrackingItem } from '@/types/tracking';
import { storage } from '@/lib/storage';
import TrackingForm from '@/components/TrackingForm';
import TrackingList from '@/components/TrackingList';
import Header from '@/components/Header';

export default function Home() {
  const [items, setItems] = useState<TrackingItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadItems = () => {
      setItems(storage.getItems());
      setIsLoaded(true);
    };
    loadItems();
  }, []);

  const handleAddItem = (item: TrackingItem) => {
    storage.addItem(item);
    setItems(storage.getItems());
  };

  const handleUpdateItem = (id: string, updates: Partial<TrackingItem>) => {
    storage.updateItem(id, updates);
    setItems(storage.getItems());
  };

  const handleDeleteItem = (id: string) => {
    storage.deleteItem(id);
    setItems(storage.getItems());
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = 
      item.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.carrier.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || item.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filterStatus={filterStatus}
        onFilterChange={setFilterStatus}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <TrackingForm onAddItem={handleAddItem} />
          </div>
          
          <div className="lg:col-span-2">
            <TrackingList 
              items={filteredItems}
              onUpdateItem={handleUpdateItem}
              onDeleteItem={handleDeleteItem}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
