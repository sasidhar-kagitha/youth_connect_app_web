import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';

import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
    standalone: true,
  selector: 'app-login-form',
  templateUrl: './login-form.html',
  styleUrls: ['./login-form.css'],
  imports:[CommonModule,ReactiveFormsModule,RouterLink]
})
export class LoginForm{
    @Output() loginData = new EventEmitter<{username:string,password:string}>();

    passwordVisible: boolean = false;

    loginForm!:FormGroup;  

    constructor(){
        this.loginForm = new FormGroup({
            username: new FormControl('',Validators.required),
            password: new FormControl('',[Validators.required,Validators.minLength(6)])
        });
    }

    togglePasswordVisibility(): void {
        this.passwordVisible = !this.passwordVisible;
    }

    onSubmit(): void {
        if(this.loginForm.valid){
            this.loginData.emit(this.loginForm.value);
            this.loginForm.reset();
        }
    }
}