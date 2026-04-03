import { Injectable, OnInit } from '@angular/core';
import { IUser } from '../Models/iuser';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Login } from './../componants/login/login';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  users: IUser[] = [];
  private userSubject = new BehaviorSubject<IUser | null>(null);
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    const storedUser = localStorage.getItem('token');
    if (storedUser) {
      this.userSubject.next(JSON.parse(storedUser));
    }
  }

  getToken(): string | null {
    const user = this.userSubject.value;
    return user ? (user.token ?? null) : null;
  }

  login(email: string, password: string): Observable<boolean> {
    // const url = `http://localhost:3000/users?email=${email}&password=${password}`;

    return this.http.get<IUser[]>('http://localhost:3000/users').pipe(
      map((users: IUser[]) => {
        const user = users.find(u =>
          u.email.trim().toLowerCase() === email.trim().toLowerCase() &&
          u.password === password
        );

        if (user) {
          const userWithToken = {
            ...user,
            token: 'fake-jwt-token-' + Math.random().toString(36).substr(2)
          };
          delete userWithToken.password;
          this.userSubject.next(userWithToken);
          localStorage.setItem('token', JSON.stringify(userWithToken));
          return true;
        }
        return false;
      })
    );
  }

  Logout() {
    this.userSubject.next(null);
    localStorage.removeItem('token');
    this.router.navigate(['/login'])
  }
  isAdmin(): boolean {
    const currentUser = this.userSubject.value;
    return currentUser?.role === 'admin';
  }

  get currentUserValue(): IUser | null {
    return this.userSubject.value;
  }

  IsLoggedIn(): boolean {
    return !!this.userSubject.value;
  }

  // login(email: string, password: string): Observable<boolean> {
  //   const params = new HttpParams()
  //     .set('email', email.trim())
  //     .set('password', password);

  //   return this.http.get<IUser[]>('http://localhost:3000/users', { params }).pipe(
  //     map((users: IUser[]) => {
  //       if (users.length > 0) {
  //         const user = users[0];
  //         const userWithToken = {
  //           ...user,
  //           token: 'fake-jwt-' + Math.random().toString(36).substring(2)
  //         };
  //         delete userWithToken.password;

  //         this.userSubject.next(userWithToken);
  //         localStorage.setItem('token', JSON.stringify(userWithToken));
  //         return true;
  //       }
  //       return false;
  //     })
  //   );
  // }

}
