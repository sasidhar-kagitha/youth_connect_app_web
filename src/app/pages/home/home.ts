import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header';
import { SidebarComponent } from '../../components/sidebar/sidebar';
import { RouterOutlet } from '@angular/router';
@Component({
    standalone: true,
    selector: 'app-home',
    templateUrl: './home.html',
    styleUrls: ['./home.css'],
    imports: [HeaderComponent, SidebarComponent, RouterOutlet]
})
export class HomePage{

    user!:any;

    constructor(private httpClient:HttpClient){

    }

    

}