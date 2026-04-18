import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServerService } from '../../../../core/services/server.service';
import { FilterStatus, SortField } from '../../../../core/models/server.model';

interface FilterOption {
  value:       FilterStatus;
  label:       string;
  activeClass: string;
}

@Component({
  selector: 'app-filters',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.css',
})
export class FiltersComponent {
  private serverService = inject(ServerService);

  filterStatus = this.serverService.filterStatus;
  searchQuery  = '';
  sortValue: SortField = 'name';

  readonly inactiveClass =
    'px-3 py-2 text-xs font-medium rounded-xl border border-gray-800 text-gray-400 hover:border-gray-600 transition cursor-pointer';

  readonly filterOptions: FilterOption[] = [
    {
      value: 'all',
      label: 'All',
      activeClass: 'px-3 py-2 text-xs font-medium rounded-xl border border-indigo-600 bg-indigo-600/20 text-indigo-400 transition cursor-pointer',
    },
    {
      value: 'up',
      label: '● Up',
      activeClass: 'px-3 py-2 text-xs font-medium rounded-xl border border-green-700 bg-green-900/30 text-green-400 transition cursor-pointer',
    },
    {
      value: 'degraded',
      label: '● Degraded',
      activeClass: 'px-3 py-2 text-xs font-medium rounded-xl border border-yellow-700 bg-yellow-900/30 text-yellow-400 transition cursor-pointer',
    },
    {
      value: 'down',
      label: '● Down',
      activeClass: 'px-3 py-2 text-xs font-medium rounded-xl border border-red-700 bg-red-900/30 text-red-400 transition cursor-pointer',
    },
  ];

  setFilter(status: FilterStatus) { this.serverService.setFilterStatus(status); }
  onSearch(query: string)         { this.serverService.setSearchQuery(query); }
  onSort(field: SortField)        { this.serverService.setSortBy(field); }
}
