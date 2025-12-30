A. Domain (La Entidad)
Todo.ts - Puro TypeScript.

export interface Todo {
  id: string;
  title: string;
  isDone: boolean;
}
B. Application (Puertos y Casos de Uso)
ITodoRepository.ts - El contrato.

import { Todo } from '../domain/Todo';
export interface ITodoRepository {
  getAll(): Promise<Todo[]>;
  add(title: string): Promise<Todo>;
}
AddTodoUseCase.ts - La acción.

import { ITodoRepository } from './ITodoRepository';
export class AddTodoUseCase {
  constructor(private repo: ITodoRepository) {}
  
  async execute(title: string) {
    if (!title.trim()) throw new Error("El título no puede estar vacío");
    return this.repo.add(title);
  }
}
C. Infrastructure (Simulando Backend)
InMemoryTodoRepo.ts - Aquí "fingimos" ser una base de datos.

import { Todo } from '../domain/Todo';
import { ITodoRepository } from '../application/ITodoRepository';
export class InMemoryTodoRepo implements ITodoRepository {
  // Array estático para simular persistencia mientras la app vive
  private todos: Todo[] = []; 
  async getAll(): Promise<Todo[]> {
    return [...this.todos]; // Devuelve copia
  }
  async add(title: string): Promise<Todo> {
    const newTodo = { id: Date.now().toString(), title, isDone: false };
    this.todos.push(newTodo);
    return newTodo;
  }
}
D. Presentation (La Conexión)
TodoViewModel.ts - El cerebro de la vista. conecta todo. Nota: Aquí instanciamos las clases manualmente para simplificar (sin 
container.ts
).

import { useState, useEffect } from 'react';
import { InMemoryTodoRepo } from '../infrastructure/InMemoryTodoRepo';
import { AddTodoUseCase } from '../application/AddTodoUseCase';
import { GetTodosUseCase } from '../application/GetTodosUseCase'; // Asume que existe
import { Todo } from '../domain/Todo';
// Instancias (Singleton pobre)
const repo = new InMemoryTodoRepo();
const addUseCase = new AddTodoUseCase(repo);
// const getUseCase = ...
export const useTodoViewModel = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState('');
  const loadTodos = async () => {
    const data = await repo.getAll(); // Simplificado direct call o useCase
    setTodos(data);
  };
  const handleAdd = async () => {
    try {
      await addUseCase.execute(text);
      setText(''); // Limpiar input
      await loadTodos(); // Refrescar lista
    } catch (e) {
      alert(e.message);
    }
  };
  useEffect(() => { loadTodos(); }, []);
  return { todos, text, setText, handleAdd };
};
TodoScreen.tsx - La Pantalla Final.

import React from 'react';
import { View, TextInput, Button, FlatList, Text, StyleSheet } from 'react-native';
import { useTodoViewModel } from './TodoViewModel';
export const TodoScreen = () => {
  // Conectamos con el Hook
  const { todos, text, setText, handleAdd } = useTodoViewModel();
  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput 
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Escribe una tarea..." 
        />
        <Button title="Agregar" onPress={handleAdd} />
      </View>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: { padding: 50, flex: 1 },
  inputRow: { flexDirection: 'row', marginBottom: 20 },
  input: { borderBottomWidth: 1, flex: 1, marginRight: 10 },
  item: { padding: 15, backgroundColor: '#eee', marginBottom: 5, borderRadius: 5 }
});