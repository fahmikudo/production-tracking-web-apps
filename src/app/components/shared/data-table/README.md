# Data Table Component

A reusable, feature-rich data table component built with Angular Material for displaying and managing tabular data.

## Features

- ✅ Material Design styling with GCP-inspired compact layout
- ✅ Built-in search functionality
- ✅ Pagination with customizable page sizes
- ✅ Sortable columns (configurable)
- ✅ Sticky actions column
- ✅ Multiple column types (text, number, date, badge, custom)
- ✅ Configurable action menu (view, edit, delete, etc.)
- ✅ Responsive design
- ✅ No data state
- ✅ Custom templates support

## Usage

### Basic Example

```typescript
import { Component } from '@angular/core';
import { DataTableComponent, DataTableColumn, DataTableAction } from './components/shared/data-table';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [DataTableComponent],
  template: `
    <app-data-table
      [columns]="columns"
      [data]="data"
      [actions]="actions"
      searchPlaceholder="Search items"
      createButtonLabel="Create Item"
      (create)="onCreate()">
    </app-data-table>
  `
})
export class ExampleComponent {
  columns: DataTableColumn[] = [
    { key: 'id', label: 'ID', type: 'number' },
    { key: 'name', label: 'Name', type: 'text' },
    { key: 'status', label: 'Status', type: 'badge', badgeConfig: {...} },
    { key: 'createdDate', label: 'Created', type: 'date', format: 'MMM d, yyyy' },
  ];

  actions: DataTableAction[] = [
    { icon: 'visibility', label: 'View', callback: (row) => this.onView(row) },
    { icon: 'edit', label: 'Edit', callback: (row) => this.onEdit(row) },
    { icon: 'delete', label: 'Delete', callback: (row) => this.onDelete(row) },
  ];

  data = [/* your data array */];

  onCreate() { /* handle create */ }
  onView(row: any) { /* handle view */ }
  onEdit(row: any) { /* handle edit */ }
  onDelete(row: any) { /* handle delete */ }
}
```

## API

### Inputs

| Input               | Type                | Default           | Description                       |
| ------------------- | ------------------- | ----------------- | --------------------------------- |
| `columns`           | `DataTableColumn[]` | `[]`              | Column definitions                |
| `data`              | `any[]`             | `[]`              | Data array to display             |
| `actions`           | `DataTableAction[]` | `[]`              | Action menu items                 |
| `searchPlaceholder` | `string`            | `'Search...'`     | Placeholder text for search input |
| `showSearch`        | `boolean`           | `true`            | Show/hide search field            |
| `showCreateButton`  | `boolean`           | `true`            | Show/hide create button           |
| `createButtonLabel` | `string`            | `'Create'`        | Label for create button           |
| `createButtonIcon`  | `string`            | `'add'`           | Material icon for create button   |
| `pageSizeOptions`   | `number[]`          | `[5, 10, 25, 50]` | Available page size options       |
| `defaultPageSize`   | `number`            | `5`               | Default rows per page             |
| `noDataMessage`     | `string`            | `'No data found'` | Message when no data available    |
| `noDataIcon`        | `string`            | `'inbox'`         | Material icon for no data state   |

### Outputs

| Output      | Type                                       | Description                           |
| ----------- | ------------------------------------------ | ------------------------------------- |
| `create`    | `EventEmitter<void>`                       | Emitted when create button is clicked |
| `rowAction` | `EventEmitter<{action: string, row: any}>` | Emitted when row action is triggered  |

### Column Types

#### DataTableColumn Interface

```typescript
interface DataTableColumn {
  key: string; // Property key in data object
  label: string; // Column header label
  type?: "text" | "badge" | "date" | "number" | "custom";
  format?: string; // Date format (e.g., 'MMM d, yyyy')
  badgeConfig?: {
    getValue: (row: any) => string;
    getClass: (row: any) => string;
  };
  customTemplate?: TemplateRef<any>;
  sortable?: boolean; // Future feature
  sticky?: boolean; // Sticky column
}
```

#### Column Type Examples

**Text Column:**

```typescript
{ key: 'name', label: 'Name', type: 'text' }
```

**Number Column:**

```typescript
{ key: 'itemCount', label: 'Items', type: 'number' }
```

**Date Column:**

```typescript
{ key: 'createdDate', label: 'Created Date', type: 'date', format: 'MMM d, yyyy' }
```

**Badge Column:**

```typescript
{
  key: 'status',
  label: 'Status',
  type: 'badge',
  badgeConfig: {
    getValue: (row) => row.status,
    getClass: (row) => row.status === 'Active' ? 'status-active' : 'status-inactive'
  }
}
```

### Actions Configuration

```typescript
interface DataTableAction {
  icon: string; // Material icon name
  label: string; // Action label
  callback: (row: any) => void; // Callback function
}
```

**Example:**

```typescript
actions: DataTableAction[] = [
  {
    icon: 'visibility',
    label: 'View',
    callback: (row) => console.log('View', row)
  },
  {
    icon: 'edit',
    label: 'Edit',
    callback: (row) => this.openEditDialog(row)
  },
  {
    icon: 'delete',
    label: 'Delete',
    callback: (row) => this.confirmDelete(row)
  }
];
```

## Styling

The component uses GCP-inspired compact design with:

- 56px pagination height
- 44px table row height
- 40px header height
- Clean borders and subtle hover effects
- Status badges with predefined classes (`.status-active`, `.status-inactive`)

### Custom Badge Styles

Add custom badge styles in your component's SCSS:

```scss
::ng-deep {
  .status-pending {
    background-color: #fff3e0;
    color: #e65100;
  }

  .status-completed {
    background-color: #e3f2fd;
    color: #1565c0;
  }
}
```

## Complete Example

See [category.ts](../../../pages/master-data/category/category.ts) for a full implementation example.

## Future Enhancements

- [ ] Column sorting
- [ ] Column filtering
- [ ] Row selection (single/multiple)
- [ ] Export to CSV/Excel
- [ ] Column reordering
- [ ] Column visibility toggle
- [ ] Inline editing
- [ ] Expandable rows
- [ ] Server-side pagination
