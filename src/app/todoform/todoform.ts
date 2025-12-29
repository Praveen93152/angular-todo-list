import { Component } from '@angular/core';

@Component({
  selector: 'app-todoform',
  imports: [],
  templateUrl: './todoform.html',
  styleUrl: './todoform.css',
})
export class Todoform {
  tasklist: any;
  constructor(private todoService: Todo) {}
  ngOnInit() {
    this.tasklist = this.todoService.getTodos();
  }


}
