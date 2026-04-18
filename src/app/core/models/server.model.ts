export type ServerStatus  = 'up' | 'down' | 'degraded';
export type ServerType    = 'web' | 'database' | 'cache' | 'api' | 'cdn';
export type SortField     = 'name' | 'responseTime' | 'uptime' | 'status';
export type SortDirection = 'asc' | 'desc';
export type FilterStatus  = ServerStatus | 'all';

export interface Server {
  id:           string;
  name:         string;
  ip:           string;
  status:       ServerStatus;
  responseTime: number;   // milliseconds
  uptime:       number;   // percentage 0–100
  location:     string;
  type:         ServerType;
  lastChecked:  Date;
  description:  string;
  port:         number;
  tags:         string[];
}
