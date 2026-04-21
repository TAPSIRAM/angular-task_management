import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, delay, Observable, of, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  router = inject(Router);

  // Authentication state
  isAuthenticatedSubject = new BehaviorSubject<boolean>(
    !!localStorage.getItem('token'),
  );
  isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  login(email: string, password: string): Observable<any> {
    const mockUser = { email: 'test@gmail.com', password: 'test@123' };

    if (email === mockUser.email && password === mockUser.password) {
      return of(mockUser).pipe(
        delay(1000),
        tap(() => {
          localStorage.setItem('token', 'mock-token-123');
          this.isAuthenticatedSubject.next(true);
        }),
      );
    }

    return throwError(() => new Error('Invalid credentials'));
  }

  logout() {
    localStorage.removeItem('token');
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }
}
