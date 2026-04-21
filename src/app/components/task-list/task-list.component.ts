import {
  Component,
  ChangeDetectionStrategy,
  ElementRef,
  ViewChild,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Task } from '../../models/task,model';
import { TaskManagementService } from '../../services/task-management-service';
import { TaskItemComponent } from '../task-item/task-item.component';
import { CreateTask } from '../create-task/create-task.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskItemComponent, CreateTask],
  templateUrl: './task-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class TaskListComponent {
  tasks$: Observable<Task[]>;

  @ViewChild('closeBtn') closeBtn!: ElementRef;
  taskService = inject(TaskManagementService);

  constructor() {
    this.tasks$ = this.taskService.tasks$;
  }

  addTaskEvent(event: { title: string; description: string }) {
    this.taskService.addTask(event.title, event.description);
    this.closeBtn.nativeElement.click();
  }
}
