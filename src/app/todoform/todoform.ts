import { Component } from '@angular/core';
import { Todo } from '../todo';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todoform',
  imports: [FormsModule],
  templateUrl: './todoform.html',
  styleUrl: './todoform.css',
})
export class Todoform {
  tasklist: any;
  task: string = '';
  constructor(private todoService: Todo) { }
  ngOnInit() {
    this.tasklist = this.todoService.getTodos();
  }

  addTask() {
    if (this.task.trim()) {
      this.todoService.addTodo(this.task);
      this.task='';
    }
  }
  reset() {
    this.task = '';
  }

}
