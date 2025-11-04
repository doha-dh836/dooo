export type TrackingStatus = 
  | 'pending'
  | 'in-transit'
  | 'out-for-delivery'
  | 'delivered'
  | 'exception';

export interface TrackingItem {
  id: string;
  trackingNumber: string;
  carrier: string;
  description: string;
  status: TrackingStatus;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
  notes?: string;
}

export interface TrackingFormData {
  trackingNumber: string;
  carrier: string;
  description: string;
  estimatedDelivery?: string;
  notes?: string;
}
