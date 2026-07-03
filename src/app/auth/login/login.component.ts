import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginRequest } from '../../models/auth.model';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit{
  loginForm:any = FormGroup
  constructor(private authService:AuthService,
     private router: Router,
     private activatedRoute:ActivatedRoute,
  ){

  }
  ngOnInit(): void {
    this.callLogin();
  }

  callLogin(){
    this.loginForm = new FormGroup({
      email:new FormControl('', Validators.required),
      password:new FormControl('', Validators.required)
    })
  }

  loginSubmit(){
     console.log(this.loginForm.value);
     if(this.loginForm.valid){
     const loginRequest:LoginRequest = {
      email: this.loginForm.value.email,
      password:this.loginForm.value.password
    }
    this.authService.getLogin(loginRequest).subscribe((resp)=>{
      console.log(resp);
     this.router.navigate(['../../dashboard'])

    })
   }
  }

  // userLogin(){
  //  if(this.loginForm.valid){
  //    const loginRequest:LoginRequest = {
  //     email: this.loginForm.value.email,
  //     password:this.loginForm.password
  //   }
  //   this.authService.getLogin(loginRequest).subscribe((resp)=>{
  //     console.log(resp)
  //   })
  //  }
  // }

}
