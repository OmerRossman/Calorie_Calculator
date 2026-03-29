import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CalorieForm } from './calorie-form/calorie-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CalorieForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-angular-app');
}
