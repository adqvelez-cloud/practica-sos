import { Taste } from "../domain/Taste";
import { ITasteRepository } from "../aplication/ports/ITasteRepository";

// Implementación concreta del repositorio de gustos en memoria.
// Esta clase maneja las operaciones CRUD para los gustos personales.
export class InMemoryTasteRepo implements ITasteRepository {

  // Arreglo privado que almacena los gustos en memoria.
  private tastes: Taste[] = []

  // Devuelve una copia del arreglo de gustos para evitar modificaciones directas.
  async getAll(): Promise<Taste[]> {
    return [...this.tastes];
  }

  // Agrega un nuevo gusto al arreglo.
  async add(name: string, isFavorite: boolean, description: string): Promise<Taste> {
    const newTaste = { id: Date.now().toString(), name, isFavorite, description }
    this.tastes.push(newTaste)
    return newTaste;
  }

  // Elimina un gusto del arreglo utilizando filter para crear un nuevo arreglo sin el elemento.
  async delete(id: string): Promise<void> {
    this.tastes = this.tastes.filter(t => t.id !== id)
  }

  // Actualiza un gusto existente en el arreglo.
  // Utiliza findIndex para localizar el elemento y luego lo reemplaza.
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
































