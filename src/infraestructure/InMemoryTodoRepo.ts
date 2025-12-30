import { Todo } from "../domain/Todo";
import { ITodoRepository } from "../aplication/ports/ITodoRepository";



export class InMemoryTodoRepo implements ITodoRepository {

  private todos: Todo[] = []
  async getAll(): Promise<Todo[]> {
    return [...this.todos];
  }
  async add(title: string): Promise<Todo> {
    // Si se agregan más parámetros, deben ser incluidos en la creación del objeto Todo.
    // Ejemplo: const newTodo = { id: Date.now().toString(), title, description, dueDate, isDone: false };
    const newAlgo = { id: Date.now.toString(), title, isDone: false }

    this.todos.push(newAlgo)
    return newAlgo;
  }
  async delete(id: string): Promise<void> {
    this.todos = this.todos.filter(t => t.id !== id)
  }

}











/* import { Todo } from "../domain/Todo";
import { ITodoRepository } from "../aplication/ports/ITodoRepository";


export class InMemoryTodoRepo implements ITodoRepository {
  private todos: Todo[] = []

  async getAll(): Promise<Todo[]> {
    return [...this.todos];

  }
  async add(title: string): Promise<Todo> {
    const newTodo = { id: Date.now().toString(), title, isDone: false }
    this.todos.push(newTodo);
    return newTodo
  }
  async delete(id: string): Promise<void> {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }
} */





















