import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Iauth } from '../models/iauth';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UserAuth {
  constructor(private httpClient: HttpClient) {}

  register(userName:string, password:string, email:string): Observable<string> {
    let registerBody = {
      "userName": userName,
      "email": email,
      "password": password
    }
    return this.httpClient.post<string>(`${environment.baseUrl}/api/Account/Register`, registerBody);
  }

  login(name:string, password:string): Observable<Iauth> {
    let loginBody = {
      "name": name,
      "password": password
    }
    return this.httpClient.post<Iauth>(`${environment.baseUrl}/api/Account/Login`, loginBody);
  }

  logout() {
    localStorage.removeItem('morentName');
    localStorage.removeItem('morentToken');
  }

  getUserLogged():boolean {
    return localStorage.getItem('morentToken') ? true : false;
  }

  getToken():string | null {
    return localStorage.getItem('morentToken');
  }
}
