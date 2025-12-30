import { ITasteRepository } from "../ports/ITasteRepository";

export class GetTasteUseCase {

  constructor(private repo: ITasteRepository) { }
  async execute() {
    return this.repo.getAll()
  }

}









































/* import { ITodoRepository } from "../ports/ITodoRepository";

export class GetTodoUseCase {

  constructor(private repo: ITodoRepository) { }

  async execute() {
    return this.repo.getAll()
  }
}























 */