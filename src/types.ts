export type ShipmentStatus = 'created' | 'transporting' | 'delivering' | 'signed' | 'exception';
export type OutletStatus = 'active' | 'paused';

export interface TrackingEvent {
  time: string;
  location: string;
  status: string;
  description: string;
}

export interface ContactInfo {
  name: string;
  phone: string;
  address: string;
}

export interface Shipment {
  id: string;
  trackingNo: string;
  company: string;
  status: ShipmentStatus;
  sender: ContactInfo;
  receiver: ContactInfo;
  sentAt: string;
  updatedAt: string;
  currentOutlet: string;
  events: TrackingEvent[];
}

export interface ExceptionShipment {
  id: string;
  trackingNo: string;
  type: string;
  level: 'low' | 'medium' | 'high';
  reason: string;
  owner: string;
  createdAt: string;
  status: 'pending' | 'processing' | 'closed';
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  shipmentCount: number;
  lastShipmentAt: string;
}

export interface Outlet {
  id: string;
  name: string;
  area: string;
  contact: string;
  phone: string;
  status: OutletStatus;
  todayInbound: number;
  todayOutbound: number;
}

export interface DashboardSummary {
  totalShipments: number;
  transporting: number;
  signed: number;
  exceptions: number;
  todayQueries: number;
  trend: Array<{ label: string; value: number }>;
}

export interface UserProfile {
  name: string;
  role: string;
  token: string;
}
