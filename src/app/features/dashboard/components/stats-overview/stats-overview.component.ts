import { Component, input } from '@angular/core';

export interface DashboardStats {
  total: number; up: number; down: number; degraded: number;
  avgUptime: number; avgResponse: number;
}

@Component({
  selector: 'app-stats-overview',
  standalone: true,
  templateUrl: './stats-overview.component.html',
  styleUrl: './stats-overview.component.css',
})
export class StatsOverviewComponent {
  stats = input.required<DashboardStats>();
}
