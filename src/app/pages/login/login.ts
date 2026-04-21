import { Component, inject, signal } from "@angular/core";
import { LoginForm } from "../../components/login-form/login-form";
import { CommonModule } from "@angular/common";
import { ChangeDetectorRef } from "@angular/core"; 
import { NgZone } from "@angular/core";
import { RouterLink,Router} from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { ToastrService } from "ngx-toastr";

@Component({
    standalone: true,
    selector: 'app-login',
    templateUrl: './login.html',
    styleUrls: ['./login.css'],
    imports:[LoginForm,CommonModule,RouterLink]
})
export class Loginpage{
    //isLoading: boolean = false;
    isLoading=signal(false);
    toastr: ToastrService=inject(ToastrService);


    constructor(private cdRef: ChangeDetectorRef,private zone: NgZone,private httpClient:HttpClient,private router: Router){}

    onLoginData(data: {username: string, password: string}):void{
        console.log(data);
        let payLoad={
            userName:data.username,
            password:data.password
        }

        // setTimeout(() => {
        
        //     // this.isLoading = false;
        //     // console.log('Login successful');
        //     // console.log(this.isLoading);
        //    // this.cdRef.detectChanges();
        //    this.isLoading.set(false);
        // }, 2000);
        // // this.isLoading = true;
        // this.isLoading.set(true);

        this.isLoading.set(true);

        this.httpClient.post<any>('http://localhost:8010/auth/login',payLoad,{
            headers:{
                'Content-Type':'application/json',
            }
        }).subscribe({
            next:(response)=>{
                console.log('Login successful');
                console.log(response);
                this.isLoading.set(false);
                localStorage.setItem('accessToken',response?.data?.accessToken);
                localStorage.setItem('refreshToken',response?.data?.refreshToken);
                localStorage.setItem('userId',response?.data?.user.id);
                const activeAccount = response?.data?.user?.accounts?.find((acc:any) => acc.default);
                localStorage.setItem('account',JSON.stringify(activeAccount));
                this.router.navigate(['/home']);
                this.toastr.success('Login successful!');

            },
            error:(error)=>{
                if (error.status === 0) {
                    this.toastr.error('Server is unreachable. Please try again later.');
                }else{
                    this.toastr.error(error.error.data.error || 'Login failed. Please try again.');
                }
                console.error('Login failed');
                console.error(error);
                this.isLoading.set(false);
            }
        })
    }

}