import { Component } from '@angular/core';
import { PostCreateComponent } from '../postcreate/post-create';

@Component({
    standalone: true,
    selector: 'app-home-content',
    templateUrl: './home-content.html',
    styleUrls: ['./home-content.css'],
    imports:[PostCreateComponent]
})
export class HomeContentComponent {}