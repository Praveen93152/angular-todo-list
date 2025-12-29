import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Todoform } from './todoform/todoform';
import { Todolist } from './todolist/todolist';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Todoform, Todolist],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first-project');
}
