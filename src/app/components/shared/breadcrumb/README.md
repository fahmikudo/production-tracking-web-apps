# Breadcrumb Component

A reusable, flexible breadcrumb navigation component for Angular applications.

## Features

✅ Fully standalone component (Angular 20+)  
✅ Configurable home link  
✅ Support for icons (Material Icons)  
✅ Type-safe with TypeScript  
✅ Automatic active state handling  
✅ Responsive and accessible  
✅ Material Design styling

## Installation

The component is located at:

```
src/app/components/shared/breadcrumb/
```

## Basic Usage

### 1. Static Breadcrumbs

```typescript
import { Component } from "@angular/core";
import { Breadcrumb, BreadcrumbItem } from "../../components/shared/breadcrumb/breadcrumb";

@Component({
  selector: "app-about",
  imports: [Breadcrumb],
  template: `<app-breadcrumb [items]="breadcrumbItems" />`,
})
export class About {
  breadcrumbItems: BreadcrumbItem[] = [{ label: "About", icon: "info" }];
}
```

### 2. Dynamic Breadcrumbs (with Route Changes)

```typescript
import { Component, computed, signal } from "@angular/core";
import { Router, NavigationEnd } from "@angular/router";
import { filter } from "rxjs";
import { Breadcrumb, BreadcrumbItem } from "../../components/shared/breadcrumb/breadcrumb";

@Component({
  selector: "app-master-data",
  imports: [Breadcrumb],
  template: `<app-breadcrumb [items]="breadcrumbItems()" />`,
})
export class MasterData {
  currentRoute = signal<string>("");

  breadcrumbItems = computed<BreadcrumbItem[]>(() => {
    const items: BreadcrumbItem[] = [{ label: "Master Data", route: "/master-data" }];

    if (this.currentRoute()) {
      items.push({ label: this.currentRoute() });
    }

    return items;
  });

  constructor(private router: Router) {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      // Update currentRoute signal based on URL
      const urlSegments = this.router.url.split("/");
      const lastSegment = urlSegments[urlSegments.length - 1];
      this.currentRoute.set(this.formatRouteName(lastSegment));
    });
  }

  private formatRouteName(route: string): string {
    return route
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }
}
```

### 3. Multi-Level Breadcrumbs

```typescript
breadcrumbItems: BreadcrumbItem[] = [
  { label: 'Settings', route: '/settings', icon: 'settings' },
  { label: 'User Profile', route: '/settings/profile', icon: 'person' },
  { label: 'Edit', icon: 'edit' }
];
```

## API

### Inputs

| Input       | Type               | Default        | Description                          |
| ----------- | ------------------ | -------------- | ------------------------------------ |
| `items`     | `BreadcrumbItem[]` | `[]`           | Array of breadcrumb items to display |
| `showHome`  | `boolean`          | `true`         | Show home link at the beginning      |
| `homeRoute` | `string`           | `'/dashboard'` | Route for home link                  |
| `homeLabel` | `string`           | `'Home'`       | Label for home link                  |

### BreadcrumbItem Interface

```typescript
interface BreadcrumbItem {
  label: string; // Display text
  route?: string; // Optional route (if clickable)
  icon?: string; // Optional Material Icon name
}
```

## Configuration Options

### Hide Home Link

```html
<app-breadcrumb [items]="breadcrumbItems" [showHome]="false" />
```

### Custom Home Link

```html
<app-breadcrumb [items]="breadcrumbItems" homeRoute="/" homeLabel="Main" />
```

### With Icons

```typescript
breadcrumbItems: BreadcrumbItem[] = [
  { label: 'Products', route: '/products', icon: 'inventory_2' },
  { label: 'Electronics', route: '/products/electronics', icon: 'devices' },
  { label: 'Laptop', icon: 'laptop' }
];
```

## Styling

The component uses Material Design principles. You can override styles globally:

```scss
// In your global styles.scss
app-breadcrumb {
  .breadcrumb {
    background-color: #fff; // Change background
  }

  .breadcrumb-item {
    &:hover:not(.active) {
      color: #your-primary-color;
    }
  }
}
```

## Accessibility

- Uses semantic `<nav>` element with `aria-label="breadcrumb"`
- Links are keyboard navigable
- Clear visual indicators for active state

## Examples

### Simple Page

```typescript
@Component({
  template: `<app-breadcrumb [items]="[{ label: 'Dashboard' }]" />`,
})
export class Dashboard {}
```

### Settings Page with Sub-sections

```typescript
@Component({
  template: `<app-breadcrumb [items]="breadcrumbs" />`,
})
export class UserSettings {
  breadcrumbs: BreadcrumbItem[] = [{ label: "Settings", route: "/settings" }, { label: "Security", route: "/settings/security" }, { label: "Two-Factor Auth" }];
}
```

## Benefits

✅ **DRY Principle** - No code duplication  
✅ **Consistent UI** - Same breadcrumb style across app  
✅ **Easy Maintenance** - Update once, apply everywhere  
✅ **Type Safety** - Full TypeScript support  
✅ **Flexible** - Works with static or dynamic data  
✅ **Lightweight** - Minimal dependencies

## Future Enhancements

- Auto-generate breadcrumbs from route config
- Custom separators
- Truncation for long paths
- Mobile optimization with ellipsis
