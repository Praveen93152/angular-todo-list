import { Component,inject} from '@angular/core';
import { Todo } from '../todo';


@Component({
  selector: 'app-todolist',
  imports: [],
  templateUrl: './todolist.html',
  styleUrl: './todolist.css',
})
export class Todolist {
  todoitems: any;
  private todoService=inject(Todo);
  ngOnInit() {
    this.todoitems =this.todoService.getTodos();
  }

}
