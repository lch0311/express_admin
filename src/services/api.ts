import { http } from './http';
import type { Customer, DashboardSummary, ExceptionShipment, Outlet, Shipment, ShipmentStatus, UserProfile } from '@/types';

export interface ShipmentQuery {
  keyword?: string;
  phone?: string;
  status?: ShipmentStatus | '';
  dateRange?: [string, string] | '';
}

export async function login(username: string, password: string) {
  const { data } = await http.post<UserProfile>('/api/login', { username, password });
  return data;
}

export async function getDashboardSummary() {
  const { data } = await http.get<DashboardSummary>('/api/dashboard/summary');
  return data;
}

export async function getShipments(params: ShipmentQuery) {
  const { data } = await http.get<Shipment[]>('/api/shipments', { params });
  return data;
}

export async function getShipmentDetail(id: string) {
  const { data } = await http.get<Shipment | null>(`/api/shipments/${id}`);
  return data;
}

export async function getExceptions() {
  const { data } = await http.get<ExceptionShipment[]>('/api/exceptions');
  return data;
}

export async function getCustomers() {
  const { data } = await http.get<Customer[]>('/api/customers');
  return data;
}

export async function getOutlets() {
  const { data } = await http.get<Outlet[]>('/api/outlets');
  return data;
}
