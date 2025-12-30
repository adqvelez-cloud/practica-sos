import { ITodoRepository } from "../ports/ITodoRepository";

export class AddTodoUseCase {
  constructor(private repo: ITodoRepository) { }
  async execute(title: string) {
    // Si se agregan más parámetros, deben ser validados aquí antes de pasarlos al repositorio.
    // Ejemplo: if (!description.trim()) throw new Error("La descripción no puede estar vacía");
    if (!title.trim()) {
      throw new Error("la cadena de texto no puede estar vacia");

    }
    return this.repo.add(title)
  }
}











/* import { ITodoRepository } from "../ports/ITodoRepository";

export class AddTodoUseCase {
  constructor(private repo: ITodoRepository) {

  }
  async execute(title: string) {
    if (!title.trim()) {
      throw new Error("el titulo no puede estar vacio")
    }
    return this.repo.add(title)

  }
}
 */


















