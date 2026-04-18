import { Component, input } from '@angular/core';
import { ServerStatus } from '../../../../core/models/server.model';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  templateUrl: './status-badge.component.html',
  styleUrl: './status-badge.component.css',
})
export class StatusBadgeComponent {
  status = input.required<ServerStatus>();
  showLabel = input(true);

  labelText(): string {
    const labels: Record<ServerStatus, string> = {
      up: 'Up',
      down: 'Down',
      degraded: 'Degraded',
    };
    return labels[this.status()];
  }

  labelColorClass(): string {
    const colors: Record<ServerStatus, string> = {
      up: 'text-green-400',
      down: 'text-red-400',
      degraded: 'text-yellow-400',
    };
    return colors[this.status()];
  }
}
