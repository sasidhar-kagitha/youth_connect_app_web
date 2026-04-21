import { Component, signal } from "@angular/core";
import { SignupForm } from "../../components/signup-form/signup-form";
import { CommonModule } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { ToastrService } from "ngx-toastr";
import { Router } from "@angular/router";

@Component({
    standalone: true,
    selector: "app-signup",
    templateUrl: "./signup.html",
    styleUrl: "./signup.css",
    imports: [SignupForm,CommonModule]
})
export class SignupPage {

    isLoading= signal<boolean>(false);

    constructor(private httpClient:HttpClient,private toastr: ToastrService,private router: Router){}

    

    onSignup(data: any): void {
        console.log(data);
        this.isLoading.set(true); 

        const payload = {
            firstName: data.firstName,
            lastName: data.lastName,
            userName: data.userName,
            password: data.password,
            email: data.email,
            mobileNo: data.mobile,
            dob: data.dob
        }

        
        this.httpClient.post('http://localhost:8010/auth/register',payload,{
            headers:{
                'Content-Type':'application/json',
            }
        }).subscribe({
            next:(response)=>{
                console.log('Signup successful');
                console.log(response);
                this.toastr.success('Signup successful! Please login to continue.');
                this.isLoading.set(false);
                this.router.navigate(['/login']);
            },
            error:(error)=>{
                  if (error.status === 0) {
                        this.toastr.error('Server is unreachable. Please try again later.');
                    }
                else if(error.error?.data){
                    this.toastr.error(error.error.data?.error);
                }else{
                    this.toastr.error('Signup failed. Please try again.');
                }
                console.error('Signup failed',error);
                this.isLoading.set(false); 
            }
        });
    


    }

}