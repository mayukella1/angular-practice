import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginRequest, LoginResponse } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http:HttpClient) { }

  getLogin(inputBody:LoginRequest):Observable<LoginResponse>{
     console.log("from service",inputBody)
    return this.http.post<LoginResponse>('http://3.110.10.177:3000/api/v1/auth/login', inputBody)
   
  }
}
