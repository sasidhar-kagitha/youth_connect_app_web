import { Component, EventEmitter, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import {  AbstractControl, FormControl, FormGroup, ReactiveFormsModule,ValidationErrors,Validators} from "@angular/forms";
import { SignupFormData } from "../../pages/signup/signup.model";
import { debounce } from "rxjs";
@Component({
    standalone: true,
    selector: "app-signup-form",
    templateUrl: "./signup-form.html",
    styleUrls: ["./signup-form.css"],
    imports: [CommonModule, RouterLink,ReactiveFormsModule]
})

export class SignupForm {

    signupForm!:FormGroup;

    @Output() signupData = new EventEmitter<SignupFormData>();

    ngOnInit(): void {
        this.signupForm = new FormGroup({
            firstName: new FormControl('',Validators.required),
            lastName: new FormControl('',Validators.required),
            email: new FormControl('',[Validators.required,Validators.email]),
            password: new FormControl('',Validators.required),
            userName: new FormControl('',Validators.required),
            confirmPassword: new FormControl('',[Validators.required ]),
            mobile: new FormControl('',[Validators.required,Validators.pattern(/^\d{10}$/)]),
            dob: new FormControl('',Validators.required)

        },{validators:this.passwordMismatch});

    }

    onSubmit(): void {
        console.log(this.signupForm);
        if(this.signupForm.valid){
            console.log(this.signupForm.value);
            this.signupData.emit(this.signupForm.value);
            this.signupForm.reset();
        }
    }

    passwordMismatch(control:AbstractControl):ValidationErrors|null{

        const passwordValue=control.get('password')?.value;
        const confirmPassword=control.get('confirmPassword')?.value;
        
        if(passwordValue!==confirmPassword)
        {
            return {passwordMismatch:true};
        }

        return null;

    }

 

}