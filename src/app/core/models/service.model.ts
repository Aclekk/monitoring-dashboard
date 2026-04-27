export type ServiceStatus = 'UP' | 'DOWN' | 'WARNING';

export interface ServiceLog {
  timestamp: string;
  message: string;
  level: 'INFO' | 'WARN' | 'ERROR';
}

export interface Service {
  id: string;
  name: string;
  version: string;
  status: ServiceStatus;
  lastHeartbeat: string;
  uptime: string;
  responseTime: number;
  logs: ServiceLog[];
}