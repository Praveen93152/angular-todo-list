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
  constructor(private todoService:Todo){}
  ngOnInit() {
    this.todoitems =this.todoService.getTodos();
  }

  deleteTask(id:number){
    console.log(id);
    this.todoService.removeTodo(id);
    this.todoitems = this.todoService.getTodos(); 
  }

}
