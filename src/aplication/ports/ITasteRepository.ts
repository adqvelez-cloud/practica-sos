import { Taste } from "../../domain/Taste";

export interface ITasteRepository {
  getAll(): Promise<Taste[]>;
  add(name: string, isFavorite: boolean, description: string): Promise<Taste>;
  delete(id: string): Promise<void>;
  update(id: string, name: string, isFavorite: boolean, description: string): Promise<Taste>;
}






















