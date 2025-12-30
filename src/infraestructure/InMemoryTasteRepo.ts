import { Taste } from "../domain/Taste";
import { ITasteRepository } from "../aplication/ports/ITasteRepository";



export class InMemoryTasteRepo implements ITasteRepository {

  private tastes: Taste[] = []
  async getAll(): Promise<Taste[]> {
    return [...this.tastes];
  }
  async add(name: string, isFavorite: boolean, description: string): Promise<Taste> {
    const newTaste = { id: Date.now().toString(), name, isFavorite, description }
    this.tastes.push(newTaste)
    return newTaste;
  }
  async delete(id: string): Promise<void> {
    this.tastes = this.tastes.filter(t => t.id !== id)
  }
  async update(id: string, name: string, isFavorite: boolean, description: string): Promise<Taste> {
    const index = this.tastes.findIndex(t => t.id === id);
    if (index === -1) {

      throw new Error("No se encontró el gusto");
    }
    const updatedTaste = { id, name, isFavorite, description };
    this.tastes[index] = updatedTaste;
    return updatedTaste;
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





















