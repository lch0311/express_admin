import axios, { type AxiosAdapter, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';
import { customers, dashboardSummary, exceptions, outlets, shipments } from './mockData';
import type { ShipmentStatus, UserProfile } from '@/types';

type QueryValue = string | number | boolean | null | undefined;
type QueryParams = Record<string, QueryValue>;

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function buildResponse<T>(config: InternalAxiosRequestConfig, data: T): AxiosResponse<T> {
  return {
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
    request: {}
  };
}

function normalizeParams(params?: unknown): QueryParams {
  return params && typeof params === 'object' ? (params as QueryParams) : {};
}

const mockAdapter: AxiosAdapter = async (config) => {
  await wait(220);
  const method = (config.method || 'get').toUpperCase();
  const url = config.url || '';
  const params = normalizeParams(config.params);

  if (method === 'POST' && url === '/api/login') {
    return buildResponse<UserProfile>(config, {
      name: '运营管理员',
      role: 'admin',
      token: 'mock-token-express-admin'
    });
  }

  if (method === 'GET' && url === '/api/dashboard/summary') {
    return buildResponse(config, dashboardSummary);
  }

  if (method === 'GET' && url === '/api/shipments') {
    const keyword = String(params.keyword || '').trim();
    const phone = String(params.phone || '').trim();
    const status = String(params.status || '').trim() as ShipmentStatus | '';
    const result = shipments.filter((item) => {
      const keywordMatched = !keyword || item.trackingNo.includes(keyword) || item.company.includes(keyword);
      const phoneMatched = !phone || item.sender.phone.includes(phone) || item.receiver.phone.includes(phone);
      const statusMatched = !status || item.status === status;
      return keywordMatched && phoneMatched && statusMatched;
    });
    return buildResponse(config, result);
  }

  const shipmentDetailMatch = url.match(/^\/api\/shipments\/(.+)$/);
  if (method === 'GET' && shipmentDetailMatch) {
    const detail = shipments.find((item) => item.id === shipmentDetailMatch[1] || item.trackingNo === shipmentDetailMatch[1]);
    return buildResponse(config, detail ?? null);
  }

  if (method === 'GET' && url === '/api/exceptions') {
    return buildResponse(config, exceptions);
  }

  if (method === 'GET' && url === '/api/customers') {
    return buildResponse(config, customers);
  }

  if (method === 'GET' && url === '/api/outlets') {
    return buildResponse(config, outlets);
  }

  return {
    data: { message: `Mock endpoint not found: ${method} ${url}` },
    status: 404,
    statusText: 'Not Found',
    headers: {},
    config,
    request: {}
  };
};

export const http = axios.create({
  baseURL: '',
  timeout: 5000,
  adapter: mockAdapter
});
