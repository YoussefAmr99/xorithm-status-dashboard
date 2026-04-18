import { Injectable, signal, computed } from '@angular/core';
import { Server, FilterStatus, SortField, SortDirection } from '../models/server.model';

/**
 * Static mock data — replaces a real API in this version.
 * In production this array would be replaced by an HTTP call or WebSocket feed.
 */
const MOCK_SERVERS: Server[] = [
  {
    id: '1', name: 'Web Server Primary', ip: '10.0.1.10', status: 'up',
    responseTime: 42, uptime: 99.98, location: 'US East (N. Virginia)',
    type: 'web', lastChecked: new Date(), port: 443,
    description: 'Primary HTTPS web server for the main application.',
    tags: ['production', 'critical'],
  },
  {
    id: '2', name: 'Web Server Backup', ip: '10.0.1.11', status: 'up',
    responseTime: 38, uptime: 99.95, location: 'US West (Oregon)',
    type: 'web', lastChecked: new Date(), port: 443,
    description: 'Backup web server for failover and load balancing.',
    tags: ['production', 'backup'],
  },
  {
    id: '3', name: 'Database Master', ip: '10.0.2.10', status: 'up',
    responseTime: 8, uptime: 99.99, location: 'US East (N. Virginia)',
    type: 'database', lastChecked: new Date(), port: 5432,
    description: 'Primary PostgreSQL master database.',
    tags: ['production', 'critical'],
  },
  {
    id: '4', name: 'Database Replica', ip: '10.0.2.11', status: 'degraded',
    responseTime: 156, uptime: 98.72, location: 'EU West (Ireland)',
    type: 'database', lastChecked: new Date(), port: 5432,
    description: 'Read replica experiencing elevated latency.',
    tags: ['production', 'replica'],
  },
  {
    id: '5', name: 'Redis Cache', ip: '10.0.3.10', status: 'up',
    responseTime: 2, uptime: 99.97, location: 'US East (N. Virginia)',
    type: 'cache', lastChecked: new Date(), port: 6379,
    description: 'In-memory caching for sessions and hot data.',
    tags: ['production'],
  },
  {
    id: '6', name: 'API Gateway', ip: '10.0.4.10', status: 'up',
    responseTime: 65, uptime: 99.90, location: 'US East (N. Virginia)',
    type: 'api', lastChecked: new Date(), port: 8080,
    description: 'API gateway handling routing, rate limiting, and auth.',
    tags: ['production', 'critical'],
  },
  {
    id: '7', name: 'CDN Edge — EU', ip: '10.0.5.10', status: 'down',
    responseTime: 0, uptime: 97.85, location: 'EU Central (Frankfurt)',
    type: 'cdn', lastChecked: new Date(), port: 80,
    description: 'CDN edge node for European traffic. Offline — investigation in progress.',
    tags: ['production', 'incident'],
  },
  {
    id: '8', name: 'CDN Edge — APAC', ip: '10.0.5.20', status: 'up',
    responseTime: 89, uptime: 99.88, location: 'AP Southeast (Singapore)',
    type: 'cdn', lastChecked: new Date(), port: 80,
    description: 'CDN edge node for Asia-Pacific traffic.',
    tags: ['production'],
  },
  {
    id: '9', name: 'Auth Service', ip: '10.0.6.10', status: 'up',
    responseTime: 28, uptime: 99.95, location: 'US East (N. Virginia)',
    type: 'api', lastChecked: new Date(), port: 3001,
    description: 'Microservice handling user authentication and JWT validation.',
    tags: ['production', 'critical'],
  },
  {
    id: '10', name: 'Email Worker', ip: '10.0.7.10', status: 'degraded',
    responseTime: 320, uptime: 96.50, location: 'US West (Oregon)',
    type: 'api', lastChecked: new Date(), port: 3002,
    description: 'Background worker for transactional emails. High queue backlog detected.',
    tags: ['production', 'worker'],
  },
];

@Injectable({ providedIn: 'root' })
export class ServerService {
  // ── Writable signals (private — mutated only via setters below) ──────────
  private readonly _servers      = signal<Server[]>(MOCK_SERVERS);
  private readonly _filterStatus = signal<FilterStatus>('all');
  private readonly _sortBy       = signal<SortField>('name');
  private readonly _sortDir      = signal<SortDirection>('asc');
  private readonly _searchQuery  = signal<string>('');

  // ── Public readonly signals (exposed to templates) ───────────────────────
  readonly filterStatus = this._filterStatus.asReadonly();
  readonly sortBy       = this._sortBy.asReadonly();
  readonly sortDir      = this._sortDir.asReadonly();
  readonly searchQuery  = this._searchQuery.asReadonly();

  /**
   * Derived list — automatically recalculates whenever any upstream
   * signal changes (filter, sort, search). No manual subscription needed.
   */
  readonly filteredServers = computed(() => {
    let result = [...this._servers()];

    // 1. Status filter
    const status = this._filterStatus();
    if (status !== 'all') {
      result = result.filter(s => s.status === status);
    }

    // 2. Search query (name, IP, location, type)
    const q = this._searchQuery().toLowerCase().trim();
    if (q) {
      result = result.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.ip.includes(q) ||
        s.location.toLowerCase().includes(q) ||
        s.type.includes(q)
      );
    }

    // 3. Sort
    const dir = this._sortDir() === 'asc' ? 1 : -1;
    result.sort((a, b) => {
      switch (this._sortBy()) {
        case 'name':         return dir * a.name.localeCompare(b.name);
        case 'responseTime': return dir * (a.responseTime - b.responseTime);
        case 'uptime':       return dir * (a.uptime - b.uptime);
        case 'status':       return dir * a.status.localeCompare(b.status);
        default:             return 0;
      }
    });

    return result;
  });

  /** Aggregate stats derived from the full (unfiltered) server list. */
  readonly stats = computed(() => {
    const all    = this._servers();
    const online = all.filter(s => s.status !== 'down');
    return {
      total:       all.length,
      up:          all.filter(s => s.status === 'up').length,
      down:        all.filter(s => s.status === 'down').length,
      degraded:    all.filter(s => s.status === 'degraded').length,
      avgUptime:   +(all.reduce((acc, s) => acc + s.uptime, 0) / all.length).toFixed(2),
      avgResponse: online.length
        ? Math.round(online.reduce((acc, s) => acc + s.responseTime, 0) / online.length)
        : 0,
    };
  });

  // ── Setters ───────────────────────────────────────────────────────────────
  setFilterStatus(status: FilterStatus) { this._filterStatus.set(status); }
  setSearchQuery(query: string)         { this._searchQuery.set(query); }

  setSortBy(field: SortField) {
    if (this._sortBy() === field) {
      // Same field clicked again — toggle direction
      this._sortDir.update(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      this._sortBy.set(field);
      this._sortDir.set('asc');
    }
  }

  getServerById(id: string) {
    return this._servers().find(s => s.id === id);
  }
}
