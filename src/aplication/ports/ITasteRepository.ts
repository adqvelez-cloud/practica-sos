import { Taste } from "../../domain/Taste";

// Interfaz que define el contrato para el repositorio de gustos.
// Todos los repositorios que implementen esta interfaz deben proporcionar estas funcionalidades.
export interface ITasteRepository {
  // Obtiene todos los gustos almacenados.
  getAll(): Promise<Taste[]>;
  // Agrega un nuevo gusto al repositorio.
  add(name: string, isFavorite: boolean, description: string): Promise<Taste>;
  // Elimina un gusto por su ID.
  delete(id: string): Promise<void>;
  // Actualiza un gusto existente.
  update(id: string, name: string, isFavorite: boolean, description: string): Promise<Taste>;
}






















