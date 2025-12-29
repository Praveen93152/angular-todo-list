import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Todo {
  id: number=3;
  todolist= [
    { id: 1, task: 'Buy groceries' },
    { id: 2, task: 'Walk the dog' },
    { id: 3, task: 'Read a book' },
  ];

  getTodos() {
    return this.todolist;
  }

  addTodo(task: string) {
    this.id += 1;
    this.todolist.push({ id: this.id, task });
  }

  removeTodo(id: number) {
    this.todolist = this.todolist.filter(todo => todo.id !== id);
  }
  
}
