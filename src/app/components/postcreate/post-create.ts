import { Component } from '@angular/core';


@Component({
    standalone: true,
    selector: 'app-post-create',
    templateUrl: './post-create.html',
    styleUrls: ['./post-create.css']
})

export class PostCreateComponent {

    isModalOpen = false;

    account:any;

    constructor(){
        this.account = JSON.parse(localStorage.getItem('account') || '{}');
    }

    onPostCreate(){
        console.log('post create clicked');
        this.isModalOpen = true;
    }
    onModalClose(){
        this.isModalOpen = false;
    }


}