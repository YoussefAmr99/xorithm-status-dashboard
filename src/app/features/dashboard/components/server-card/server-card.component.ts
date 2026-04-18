import { Component, input, output } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { Server } from '../../../../core/models/server.model';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';

const TYPE_ICONS: Record<string, string> = {
  web:      '🌐',
  database: '🗄️',
  cache:    '⚡',
  api:      '🔌',
  cdn:      '🌍',
};

@Component({
  selector: 'app-server-card',
  standalone: true,
  imports: [StatusBadgeComponent, UpperCasePipe],
  templateUrl: './server-card.component.html',
  styleUrl: './server-card.component.css',
})
export class ServerCardComponent {
  server = input.required<Server>();
  select = output<Server>();

  icon(): string {
    return TYPE_ICONS[this.server().type] ?? '🖥️';
  }

  responseClass(): string {
    if (this.server().status === 'down') return 'text-gray-500';
    const rt = this.server().responseTime;
    if (rt < 100) return 'text-green-400';
    if (rt < 300) return 'text-yellow-400';
    return 'text-red-400';
  }

  uptimeClass(): string {
    const u = this.server().uptime;
    if (u >= 99.9) return 'text-green-400';
    if (u >= 98)   return 'text-yellow-400';
    return 'text-red-400';
  }
}
