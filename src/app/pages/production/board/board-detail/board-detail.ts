import { Component, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

interface Task {
  id: number;
  title: string;
  name: string;
  description: string;
  start_date: Date;
  end_date: Date;
  label: string;
  po_number: string;
  pic: string;
  status: string;
}

@Component({
  selector: 'app-board-detail',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
  ],
  templateUrl: './board-detail.html',
  styleUrl: './board-detail.scss',
})
export class BoardDetail {
  data: Task = inject(MAT_DIALOG_DATA);
  dialogRef = inject(MatDialogRef<BoardDetail>);
  private fb = inject(FormBuilder);

  taskForm: FormGroup;

  statusOptions = [
    { value: 'todo', label: 'To-Do' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'quality_control', label: 'Quality Control' },
    { value: 'passed', label: 'Passed' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'done', label: 'Done' },
  ];

  constructor() {
    this.taskForm = this.fb.group({
      title: [this.data.title, Validators.required],
      description: [this.data.description],
      start_date: [this.data.start_date, Validators.required],
      end_date: [this.data.end_date, Validators.required],
      po_number: [this.data.po_number, Validators.required],
      pic: [this.data.pic, Validators.required],
      status: [this.data.status, Validators.required],
      label: [this.data.label, Validators.required],
    });
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }

  close(): void {
    this.dialogRef.close();
  }

  save(): void {
    if (this.taskForm.valid) {
      const updatedTask = {
        ...this.data,
        ...this.taskForm.value,
      };
      this.dialogRef.close(updatedTask);
    }
  }
}
