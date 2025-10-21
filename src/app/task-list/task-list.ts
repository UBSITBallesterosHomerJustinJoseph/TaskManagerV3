import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService, Task } from '../task';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {
  editingTaskId: number | null = null;
  editedDescription: string = '';

  constructor(public taskService: TaskService) {}

  get tasks() {
    return this.taskService.getTasks();
  }

  toggleTask(task: Task) {
    this.taskService.toggleTaskCompletion(task);
  }

  deleteTask(task: Task) {
    this.taskService.deleteTask(task);
  }

  startEditing(task: Task) {
    this.editingTaskId = task.id;
    this.editedDescription = task.description;
  }

  saveEdit(task: Task) {
    this.taskService.editTask(task.id, this.editedDescription);
    this.editingTaskId = null;
  }

  cancelEdit() {
    this.editingTaskId = null;
  }
}
