import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Server, ServerStatus } from '../../../../core/models/server.model';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';

@Component({
  selector: 'app-server-detail-modal',
  standalone: true,
  imports: [StatusBadgeComponent, DatePipe],
  templateUrl: './server-detail-modal.component.html',
  styleUrl: './server-detail-modal.component.css',
})
export class ServerDetailModalComponent {
  server = input.required<Server>();
  close  = output<void>();

  stripeClass(): string {
    const map: Record<ServerStatus, string> = {
      up:       'h-1 w-full bg-green-500',
      down:     'h-1 w-full bg-red-500',
      degraded: 'h-1 w-full bg-yellow-500',
    };
    return map[this.server().status];
  }

  responseClass(): string {
    if (this.server().status === 'down') return 'text-2xl font-bold text-gray-500';
    const rt = this.server().responseTime;
    if (rt < 100) return 'text-2xl font-bold text-green-400';
    if (rt < 300) return 'text-2xl font-bold text-yellow-400';
    return 'text-2xl font-bold text-red-400';
  }

  uptimeClass(): string {
    const u = this.server().uptime;
    if (u >= 99.9) return 'text-2xl font-bold text-green-400';
    if (u >= 98)   return 'text-2xl font-bold text-yellow-400';
    return 'text-2xl font-bold text-red-400';
  }

  uptimeBarClass(): string {
    const u = this.server().uptime;
    if (u >= 99.9) return 'h-full rounded-full bg-green-500 transition-all duration-700';
    if (u >= 98)   return 'h-full rounded-full bg-yellow-500 transition-all duration-700';
    return 'h-full rounded-full bg-red-500 transition-all duration-700';
  }
}
