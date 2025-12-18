import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogModule,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CategoryData } from './category';

export interface CategoryDialogData {
  mode: 'create' | 'edit' | 'view';
  category?: CategoryData;
}

@Component({
  selector: 'app-category-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './category-dialog.html',
  styleUrl: './category-dialog.scss',
})
export class CategoryDialogComponent implements OnInit {
  categoryForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<CategoryDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: CategoryDialogData
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    if (
      (this.data.mode === 'edit' || this.data.mode === 'view') &&
      this.data.category
    ) {
      this.categoryForm = this.fb.group({
        name: [this.data.category.name, Validators.required],
        description: [this.data.category.description, Validators.required],
        status: [this.data.category.status, Validators.required],
        itemCount: [{ value: this.data.category.itemCount, disabled: true }],
      });

      // Disable all fields in view mode
      if (this.data.mode === 'view') {
        this.categoryForm.disable();
      }
    } else {
      this.categoryForm = this.fb.group({
        name: ['', Validators.required],
        description: ['', Validators.required],
        status: ['Active', Validators.required],
      });
    }
  }

  onSubmit(): void {
    if (this.categoryForm.valid) {
      const formValue = this.categoryForm.getRawValue();
      const result: Partial<CategoryData> = {
        ...formValue,
        ...(this.data.mode === 'edit' && this.data.category
          ? { id: this.data.category.id }
          : {}),
        ...(this.data.mode === 'create'
          ? { itemCount: 0, createdDate: new Date() }
          : { createdDate: this.data.category?.createdDate }),
      };
      this.dialogRef.close(result);
    }
  }
}
