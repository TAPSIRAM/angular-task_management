import { Injectable } from '@angular/core';
import { Task } from '../models/task,model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskManagementService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Learn Angular Standalone Components',
      description:
        'Understand how standalone components remove the need for NgModules.',
      completed: false,
    },
    {
      id: 2,
      title: 'Understand BehaviorSubject',
      description:
        'Use BehaviorSubject in a service to manage shared application state.',
      completed: false,
    },
    {
      id: 3,
      title: 'Implement trackBy',
      description: 'Optimize ngFor rendering using trackBy function.',
      completed: true,
    },
  ];

  private taskListsSubject = new BehaviorSubject<Task[]>(this.tasks);
  tasks$ = this.taskListsSubject.asObservable();

  addTask(title: string, description: string) {
    const newTask: Task = {
      id: Date.now(),
      title,
      description,
      completed: false,
    };

    this.tasks = [...this.tasks, newTask];
    this.taskListsSubject.next(this.tasks);
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.taskListsSubject.next(this.tasks);
  }
}
