import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth-service';
import { Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { of, throwError } from 'rxjs';

describe('AuthService', () => {
  let service: AuthService;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    TestBed.configureTestingModule({
      providers: [
        AuthService,
        { provide: Router, useValue: routerSpy }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    });
    // Clear localStorage before each test
    localStorage.removeItem('token');
    service = TestBed.inject(AuthService);
  });

  it('should initialize isAuthenticatedSubject as false if no token', () => {
    expect(service.isAuthenticatedSubject.value).toBeFalse();
  });

  it('should initialize isAuthenticatedSubject as true if token exists', () => {
    localStorage.setItem('token', 'mock-token-123');
    const newService = TestBed.inject(AuthService);
    expect(newService.isAuthenticatedSubject.value).toBeTrue();
  });

  it('should login successfully with correct credentials', (done) => {
    service.login('test@gmail.com', 'test@123').subscribe(user => {
      expect(user).toEqual({ email: 'test@gmail.com', password: 'test@123' });
      expect(localStorage.getItem('token')).toBe('mock-token-123');
      expect(service.isAuthenticatedSubject.value).toBeTrue();
      done();
    });
  });

  it('should fail login with incorrect credentials', (done) => {
    service.login('wrong', 'wrong').subscribe({
      next: () => {},
      error: (err) => {
        expect(err).toBeTruthy();
        expect(localStorage.getItem('token')).toBeNull();
        expect(service.isAuthenticatedSubject.value).toBeFalse();
        done();
      }
    });
  });

  it('should logout and clear token and update state', () => {
    localStorage.setItem('token', 'mock-token-123');
    service.isAuthenticatedSubject.next(true);
    service.logout();
    expect(localStorage.getItem('token')).toBeNull();
    expect(service.isAuthenticatedSubject.value).toBeFalse();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('isAuthenticated() should return current auth state', () => {
    service.isAuthenticatedSubject.next(true);
    expect(service.isAuthenticated()).toBeTrue();
    service.isAuthenticatedSubject.next(false);
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('isAuthenticated$ emits correct values', (done) => {
    const emitted: boolean[] = [];
    const sub = service.isAuthenticated$.subscribe(val => {
      emitted.push(val);
      if (emitted.length === 2) {
        expect(emitted).toEqual([false, true]);
        sub.unsubscribe();
        done();
      }
    });
    service.isAuthenticatedSubject.next(true);
  });
});

// END_OF_FILE