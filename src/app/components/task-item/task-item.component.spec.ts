import { TestBed } from '@angular/core/testing';
import { TaskItemComponent } from './task-item.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TaskManagementService } from '../../services/task-management-service';
import { Task } from '../../models/task,model';

describe('TaskItemComponent', () => {
  let component: TaskItemComponent;
  let taskServiceSpy: jasmine.SpyObj<TaskManagementService>;

  const mockTask: Task = {
    id: 1,
    title: 'Test Task',
    description: 'Test Description',
    completed: false
  };

  beforeEach(() => {
    taskServiceSpy = jasmine.createSpyObj('TaskManagementService', ['deleteTask']);

    TestBed.configureTestingModule({
      imports: [TaskItemComponent],
      providers: [
        { provide: TaskManagementService, useValue: taskServiceSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });

    const fixture = TestBed.createComponent(TaskItemComponent);
    component = fixture.componentInstance;
    component.task = { ...mockTask };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have the correct task input', () => {
    expect(component.task).toEqual(mockTask);
  });

  it('should call taskService.deleteTask with correct id when delete() is called', () => {
    component.delete();
    expect(taskServiceSpy.deleteTask).toHaveBeenCalledWith(mockTask.id);
  });

  it('should not call deleteTask if task is undefined', () => {
    component.task = undefined as any;
    component.delete();
    expect(taskServiceSpy.deleteTask).not.toHaveBeenCalled();
  });

  it('should have taskService injected', () => {
    expect(component.taskService).toBeTruthy();
  });
});

// END_OF_FILE