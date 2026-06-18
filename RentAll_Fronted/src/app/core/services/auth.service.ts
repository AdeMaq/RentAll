import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequest } from '../models/login-request.model';
import { LoginResponse } from '../models/login-response.model';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private http: HttpClient) { }

  private loginapiUrl = 'https://localhost:7122/api/auth/login';
  private UserNameSubject = new BehaviorSubject<string|null>( localStorage.getItem('userName'));
  userName$ = this.UserNameSubject.asObservable();
  private LoggedInSubject = new BehaviorSubject<boolean>( !!localStorage.getItem('id'));
  isLoggedIn$ = this.LoggedInSubject.asObservable();
  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.loginapiUrl, request);
  }
  setSession(response:LoginResponse){
    localStorage.setItem('id',response.id.toString());
    localStorage.setItem("userName",response.userName);
    this.UserNameSubject.next(response.userName);
    this.LoggedInSubject.next(true);
  }

  logout(){
    localStorage.clear();
    this.LoggedInSubject.next(false);
    this.UserNameSubject.next(null);
  }

  getUserId():number | null{
    const id = localStorage.getItem('id');
    return id ? Number(id): null;
  }

  getUserName():string | null {
    return localStorage.getItem('userName');
  }

}

