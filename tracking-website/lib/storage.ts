import { TrackingItem } from '@/types/tracking';

const STORAGE_KEY = 'tracking-items';

export const storage = {
  getItems: (): TrackingItem[] => {
    if (typeof window === 'undefined') return [];
    try {
      const items = localStorage.getItem(STORAGE_KEY);
      return items ? JSON.parse(items) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  saveItems: (items: TrackingItem[]): void => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },

  addItem: (item: TrackingItem): void => {
    const items = storage.getItems();
    items.unshift(item);
    storage.saveItems(items);
  },

  updateItem: (id: string, updates: Partial<TrackingItem>): void => {
    const items = storage.getItems();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updates, updatedAt: new Date().toISOString() };
      storage.saveItems(items);
    }
  },

  deleteItem: (id: string): void => {
    const items = storage.getItems();
    const filtered = items.filter(item => item.id !== id);
    storage.saveItems(filtered);
  },
};
