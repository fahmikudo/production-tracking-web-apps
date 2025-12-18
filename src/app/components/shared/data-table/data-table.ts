import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  AfterViewInit,
  TemplateRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';

export interface DataTableColumn {
  key: string;
  label: string;
  type?: 'text' | 'badge' | 'date' | 'number' | 'custom';
  format?: string; // For date format or custom formatting
  badgeConfig?: {
    getValue: (row: any) => string;
    getClass: (row: any) => string;
  };
  customTemplate?: TemplateRef<any>;
  sortable?: boolean;
  sticky?: boolean;
}

export interface DataTableAction {
  icon: string;
  label: string;
  callback: (row: any) => void;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatTooltipModule,
    MatCardModule,
    FormsModule,
  ],
  templateUrl: './data-table.html',
  styleUrl: './data-table.scss',
})
export class DataTableComponent implements AfterViewInit {
  @Input() columns: DataTableColumn[] = [];
  @Input() data: any[] = [];
  @Input() searchPlaceholder: string = 'Search...';
  @Input() showSearch: boolean = true;
  @Input() showCreateButton: boolean = true;
  @Input() createButtonLabel: string = 'Create';
  @Input() createButtonIcon: string = 'add';
  @Input() actions: DataTableAction[] = [];
  @Input() pageSizeOptions: number[] = [5, 10, 25, 50];
  @Input() defaultPageSize: number = 5;
  @Input() noDataMessage: string = 'No data found';
  @Input() noDataIcon: string = 'inbox';

  @Output() create = new EventEmitter<void>();
  @Output() rowAction = new EventEmitter<{ action: string; row: any }>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  dataSource!: MatTableDataSource<any>;
  displayedColumns: string[] = [];

  ngOnInit() {
    this.dataSource = new MatTableDataSource(this.data);
    this.displayedColumns = [...this.columns.map((col) => col.key), 'actions'];

    // Custom filter predicate for better search
    this.dataSource.filterPredicate = (data: any, filter: string) => {
      const searchStr = filter.toLowerCase();
      return this.columns.some((col) => {
        const value = data[col.key];
        return value && value.toString().toLowerCase().includes(searchStr);
      });
    };
  }

  ngAfterViewInit() {
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
    }
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  onCreate() {
    this.create.emit();
  }

  onAction(action: DataTableAction, row: any) {
    action.callback(row);
  }

  getColumnValue(row: any, column: DataTableColumn): any {
    return row[column.key];
  }

  getBadgeClass(row: any, column: DataTableColumn): string {
    if (column.badgeConfig) {
      return column.badgeConfig.getClass(row);
    }
    return '';
  }
}
