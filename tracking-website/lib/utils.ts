import { TrackingStatus } from '@/types/tracking';

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getStatusColor(status: TrackingStatus): string {
  const colors: Record<TrackingStatus, string> = {
    'pending': 'bg-gray-100 text-gray-800 border-gray-300',
    'in-transit': 'bg-blue-100 text-blue-800 border-blue-300',
    'out-for-delivery': 'bg-purple-100 text-purple-800 border-purple-300',
    'delivered': 'bg-green-100 text-green-800 border-green-300',
    'exception': 'bg-red-100 text-red-800 border-red-300',
  };
  return colors[status];
}

export function getStatusLabel(status: TrackingStatus): string {
  const labels: Record<TrackingStatus, string> = {
    'pending': 'Pending',
    'in-transit': 'In Transit',
    'out-for-delivery': 'Out for Delivery',
    'delivered': 'Delivered',
    'exception': 'Exception',
  };
  return labels[status];
}
