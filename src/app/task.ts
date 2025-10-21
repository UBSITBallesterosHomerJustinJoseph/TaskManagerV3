import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  description: string;
  isCompleted: boolean;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [];
  private nextId = 1;
  private currentFilter: 'all' | 'active' | 'completed' = 'all';

  getTasks(): Task[] {
    switch (this.currentFilter) {
      case 'active':
        return this.tasks.filter(t => !t.isCompleted);
      case 'completed':
        return this.tasks.filter(t => t.isCompleted);
      default:
        return this.tasks;
    }
  }

  addTask(description: string) {
    if (!description.trim()) return;
    this.tasks.push({
      id: this.nextId++,
      description,
      isCompleted: false,
      createdAt: new Date()
    });
  }

  toggleTaskCompletion(task: Task) {
    task.isCompleted = !task.isCompleted;
  }

  deleteTask(task: Task) {
    this.tasks = this.tasks.filter(t => t.id !== task.id);
  }

  editTask(id: number, newDescription: string) {
    const task = this.tasks.find(t => t.id === id);
    if (task && newDescription.trim()) {
      task.description = newDescription.trim();
    }
  }

  setFilter(filter: 'all' | 'active' | 'completed') {
    this.currentFilter = filter;
  }

  getCurrentFilter() {
    return this.currentFilter;
  }

  getTaskCount() {
    return this.tasks.length;
  }

  getCompletedCount() {
    return this.tasks.filter(t => t.isCompleted).length;
  }

  getRemainingCount() {
    return this.tasks.filter(t => !t.isCompleted).length;
  }
}
