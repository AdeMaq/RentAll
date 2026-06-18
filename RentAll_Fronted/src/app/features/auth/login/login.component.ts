import { Component } from '@angular/core';
import {FormGroup,FormControl,Validators,ReactiveFormsModule} from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { LoginRequest } from '../../../core/models/login-request.model';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm = new  FormGroup({
    email: new FormControl('',{nonNullable:true,validators:[Validators.required]}),
    password: new FormControl('',{nonNullable:true,validators:[Validators.required]})
  });

  constructor(private authService: AuthService,private router:Router) { }
  onSubmit() {
    if(this.loginForm.invalid){
      return;
    }

    const request:LoginRequest = this.loginForm.getRawValue();
    this.authService.login(request).subscribe({
      next:(response)=>{
        this.authService.setSession(response);
        console.log('Login successfull');
        this.router.navigate(['/dashboard']);
      },
      error:(error)=>{
        console.log("login failed",error);
      }
      
    });
  }
}
