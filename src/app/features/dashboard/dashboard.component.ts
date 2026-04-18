import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServerService } from '../../core/services/server.service';
import { Server } from '../../core/models/server.model';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { StatsOverviewComponent } from './components/stats-overview/stats-overview.component';
import { FiltersComponent } from './components/filters/filters.component';
import { ServerCardComponent } from './components/server-card/server-card.component';
import { ServerDetailModalComponent } from './components/server-detail-modal/server-detail-modal.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    StatsOverviewComponent,
    FiltersComponent,
    ServerCardComponent,
    ServerDetailModalComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  serverService  = inject(ServerService);
  selectedServer = signal<Server | null>(null);

  openModal(server: Server) { this.selectedServer.set(server); }
  closeModal()              { this.selectedServer.set(null); }
}
