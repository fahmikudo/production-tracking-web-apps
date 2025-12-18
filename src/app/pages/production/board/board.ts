import { Component, inject } from '@angular/core';
import {
  CdkDragDrop,
  DragDropModule,
  moveItemInArray,
  transferArrayItem,
} from '@angular/cdk/drag-drop';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { BoardDetail } from './board-detail/board-detail';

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
  selector: 'app-board',
  imports: [
    CommonModule,
    DragDropModule,
    MatCardModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
  ],
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class Board {
  private dialog = inject(MatDialog);

  columns = [
    { id: 'todo', title: 'To-Do', tasks: [] as Task[] },
    { id: 'in-progress', title: 'In-Progress', tasks: [] as Task[] },
    { id: 'quality-control', title: 'Quality-Control', tasks: [] as Task[] },
    { id: 'passed', title: 'Passed', tasks: [] as Task[] },
    { id: 'rejected', title: 'Rejected', tasks: [] as Task[] },
    { id: 'done', title: 'Done', tasks: [] as Task[] },
  ];

  constructor() {
    // Sample data for demonstration
    this.columns[0].tasks = [
      {
        id: 1,
        title: 'Task 1',
        name: 'Initial Setup',
        description: 'Set up the project infrastructure and dependencies',
        start_date: new Date('2025-12-18'),
        end_date: new Date('2025-12-20'),
        label: 'Setup',
        po_number: 'PO-001',
        pic: 'John Doe',
        status: 'todo',
      },
      {
        id: 2,
        title: 'Task 2',
        name: 'Database Design',
        description: 'Design the database schema for production tracking',
        start_date: new Date('2025-12-19'),
        end_date: new Date('2025-12-22'),
        label: 'Database',
        po_number: 'PO-002',
        pic: 'Jane Smith',
        status: 'todo',
      },
    ];

    this.columns[1].tasks = [
      {
        id: 3,
        title: 'Task 3',
        name: 'API Development',
        description: 'Develop REST APIs for production tracking',
        start_date: new Date('2025-12-17'),
        end_date: new Date('2025-12-21'),
        label: 'Backend',
        po_number: 'PO-003',
        pic: 'Bob Johnson',
        status: 'in_progress',
      },
    ];
  }

  drop(event: CdkDragDrop<Task[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );

      // Update task status based on the target column
      const task = event.container.data[event.currentIndex];
      const targetColumn = this.columns.find(
        (col) => col.tasks === event.container.data
      );
      if (task && targetColumn) {
        task.status = targetColumn.id.replace('-', '_');
      }
    }
  }

  getConnectedLists(): string[] {
    return this.columns.map((col) => col.id);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  openTaskDetail(task: Task): void {
    const dialogRef = this.dialog.open(BoardDetail, {
      width: '700px',
      data: task,
    });

    dialogRef.afterClosed().subscribe((updatedTask) => {
      if (updatedTask) {
        // Find and update the task in the appropriate column
        for (const column of this.columns) {
          const taskIndex = column.tasks.findIndex(
            (t) => t.id === updatedTask.id
          );
          if (taskIndex !== -1) {
            column.tasks[taskIndex] = updatedTask;
            break;
          }
        }
      }
    });
  }
}
