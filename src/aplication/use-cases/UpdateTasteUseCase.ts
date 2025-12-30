import { ITasteRepository } from "../ports/ITasteRepository";

export class UpdateTasteUseCase {
  constructor(private repo: ITasteRepository) { }
  async execute(id: string, name: string, isFavorite: boolean, description: string) {
    if (!name.trim()) {
      throw new Error("El nombre no puede estar vacío");
    }
    return this.repo.update(id, name, isFavorite, description)
  }
}