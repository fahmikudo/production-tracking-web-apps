import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import {
  DataTableComponent,
  DataTableColumn,
  DataTableAction,
} from '../../../components/shared/data-table';
import { CategoryDialogComponent } from './category-dialog';
import { DeleteConfirmationDialogComponent } from './delete-confirmation-dialog';

export interface CategoryData {
  id: number;
  name: string;
  description: string;
  itemCount: number;
  status: 'Active' | 'Inactive';
  createdDate: Date;
}

// Mock data
const CATEGORY_DATA: CategoryData[] = [
  {
    id: 1,
    name: 'Electronics',
    description: 'Electronic devices and accessories',
    itemCount: 145,
    status: 'Active',
    createdDate: new Date('2024-01-15'),
  },
  {
    id: 2,
    name: 'Furniture',
    description: 'Home and office furniture',
    itemCount: 89,
    status: 'Active',
    createdDate: new Date('2024-02-20'),
  },
  {
    id: 3,
    name: 'Clothing',
    description: 'Apparel and fashion items',
    itemCount: 234,
    status: 'Active',
    createdDate: new Date('2024-03-10'),
  },
  {
    id: 4,
    name: 'Books',
    description: 'Books and publications',
    itemCount: 567,
    status: 'Active',
    createdDate: new Date('2024-01-05'),
  },
  {
    id: 5,
    name: 'Sports',
    description: 'Sports equipment and gear',
    itemCount: 78,
    status: 'Inactive',
    createdDate: new Date('2024-04-12'),
  },
  {
    id: 6,
    name: 'Toys',
    description: 'Toys and games for all ages',
    itemCount: 156,
    status: 'Active',
    createdDate: new Date('2024-02-28'),
  },
  {
    id: 7,
    name: 'Kitchen',
    description: 'Kitchen appliances and utensils',
    itemCount: 92,
    status: 'Active',
    createdDate: new Date('2024-03-15'),
  },
  {
    id: 8,
    name: 'Garden',
    description: 'Garden tools and outdoor items',
    itemCount: 45,
    status: 'Active',
    createdDate: new Date('2024-04-01'),
  },
  {
    id: 9,
    name: 'Automotive',
    description: 'Car parts and accessories',
    itemCount: 203,
    status: 'Active',
    createdDate: new Date('2024-01-20'),
  },
  {
    id: 10,
    name: 'Beauty',
    description: 'Beauty and personal care products',
    itemCount: 118,
    status: 'Active',
    createdDate: new Date('2024-03-25'),
  },
];

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, DataTableComponent, MatDialogModule],
  templateUrl: './category.html',
  styleUrl: './category.scss',
})
export class Category {
  constructor(private dialog: MatDialog) {}
  // Table configuration
  columns: DataTableColumn[] = [
    { key: 'id', label: 'ID', type: 'number' },
    { key: 'name', label: 'Name', type: 'text' },
    { key: 'description', label: 'Description', type: 'text' },
    { key: 'itemCount', label: 'Items', type: 'number' },
    {
      key: 'status',
      label: 'Status',
      type: 'badge',
      badgeConfig: {
        getValue: (row: CategoryData) => row.status,
        getClass: (row: CategoryData) =>
          row.status === 'Active' ? 'status-active' : 'status-inactive',
      },
    },
    {
      key: 'createdDate',
      label: 'Created Date',
      type: 'date',
      format: 'MMM d, yyyy',
    },
  ];

  actions: DataTableAction[] = [
    {
      icon: 'visibility',
      label: 'View',
      callback: (row: CategoryData) => this.onView(row),
    },
    {
      icon: 'edit',
      label: 'Edit',
      callback: (row: CategoryData) => this.onEdit(row),
    },
    {
      icon: 'delete',
      label: 'Delete',
      callback: (row: CategoryData) => this.onDelete(row),
    },
  ];

  data = CATEGORY_DATA;

  onCreate() {
    const dialogRef = this.dialog.open(CategoryDialogComponent, {
      width: '500px',
      maxWidth: '90vw',
      disableClose: false,
      data: {
        mode: 'create',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const newCategory: CategoryData = {
          id: this.data.length + 1,
          name: result.name,
          description: result.description,
          itemCount: 0,
          status: result.status,
          createdDate: new Date(),
        };
        this.data = [...this.data, newCategory];
        console.log('Category created:', newCategory);
      }
    });
  }

  onEdit(category: CategoryData) {
    const dialogRef = this.dialog.open(CategoryDialogComponent, {
      width: '500px',
      maxWidth: '90vw',
      disableClose: false,
      data: {
        mode: 'edit',
        category: category,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const index = this.data.findIndex((c) => c.id === category.id);
        if (index !== -1) {
          this.data[index] = { ...this.data[index], ...result };
          this.data = [...this.data];
          console.log('Category updated:', this.data[index]);
        }
      }
    });
  }

  onDelete(category: CategoryData) {
    const dialogRef = this.dialog.open(DeleteConfirmationDialogComponent, {
      width: '480px',
      maxWidth: '90vw',
      disableClose: false,
      data: {
        category: category,
      },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        const index = this.data.findIndex((c) => c.id === category.id);
        if (index !== -1) {
          this.data = this.data.filter((c) => c.id !== category.id);
          console.log('Category deleted:', category);
        }
      }
    });
  }

  onView(category: CategoryData) {
    this.dialog.open(CategoryDialogComponent, {
      width: '500px',
      maxWidth: '90vw',
      disableClose: false,
      data: {
        mode: 'view',
        category: category,
      },
    });
  }
}
