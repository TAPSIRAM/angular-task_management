import { TestBed } from '@angular/core/testing';
import { TaskManagementService } from './task-management-service';
import { Task } from '../models/task,model';

describe('TaskManagementService', () => {
  let service: TaskManagementService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TaskManagementService]
    });
    service = TestBed.inject(TaskManagementService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize with 3 tasks', (done) => {
    service.tasks$.subscribe(tasks => {
      expect(tasks.length).toBe(3);
      expect(tasks[0].id).toBe(1);
      expect(tasks[1].id).toBe(2);
      expect(tasks[2].id).toBe(3);
      done();
    });
  });

  it('should add a new task', (done) => {
    const title = 'New Task';
    const description = 'New Description';
    service.addTask(title, description);

    service.tasks$.subscribe(tasks => {
      const found = tasks.find(t => t.title === title && t.description === description);
      expect(found).toBeTruthy();
      expect(found!.completed).toBe(false);
      expect(tasks.length).toBe(4);
      done();
    });
  });

  it('should delete a task by id', (done) => {
    service.deleteTask(2);

    service.tasks$.subscribe(tasks => {
      expect(tasks.length).toBe(2);
      expect(tasks.find(t => t.id === 2)).toBeUndefined();
      done();
    });
  });

  it('should not delete any task if id does not exist', (done) => {
    service.deleteTask(999);

    service.tasks$.subscribe(tasks => {
      expect(tasks.length).toBe(3);
      done();
    });
  });

  it('should set completed to false for new tasks', (done) => {
    service.addTask('Test', 'Test Desc');
    service.tasks$.subscribe(tasks => {
      const last = tasks[tasks.length - 1];
      expect(last.completed).toBe(false);
      done();
    });
  });
});

// END_OF_FILE