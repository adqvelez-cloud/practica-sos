import { ITasteRepository } from "../ports/ITasteRepository";

export class AddTasteUseCase {
  constructor(private repo: ITasteRepository) { }
  async execute(name: string, isFavorite: boolean, description: string) {
    if (!name.trim()) {
      throw new Error("El nombre no puede estar vacío");
    }
    return this.repo.add(name, isFavorite, description)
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


















