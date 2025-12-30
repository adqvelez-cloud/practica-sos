import { Todo } from "../../domain/Todo";

export interface ITodoRepository {
  getAll(): Promise<Todo[]>;
  // Si se agregan más parámetros, el método add debe aceptar estos nuevos campos.
  // Ejemplo: add(title: string, description?: string, dueDate?: Date): Promise<Todo>;
  add(title: string): Promise<Todo>;
  delete(id: string): Promise<void>;
}






















