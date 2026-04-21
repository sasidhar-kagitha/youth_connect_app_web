import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Loginpage } from './pages/login/login';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Loginpage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('socialMediaApp');
}
