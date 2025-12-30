import { ITasteRepository } from "../ports/ITasteRepository";

export class DeleteTasteUseCase {
  constructor(private repo: ITasteRepository) { }

  async execute(id: string) {
    return this.repo.delete(id);
  }
}













/* import { ITodoRepository } from "../ports/ITodoRepository";

export class DeleteTodoUseCase {
  constructor(private repo: ITodoRepository) { }

  async execute(id: string) {
    return this.repo.delete(id);
  }
} */