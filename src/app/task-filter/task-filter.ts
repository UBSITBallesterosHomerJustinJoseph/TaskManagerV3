import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../task';

@Component({
  selector: 'app-task-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-filter.html',
  styleUrl: './task-filter.css'
})
export class TaskFilter {
  constructor(public taskService: TaskService){}

  setFilter(filter: 'all' | 'active' | 'completed'){
    this.taskService.setFilter(filter);
  }
  get currentFilter() {
    return this.taskService.getCurrentFilter();
  }
}
