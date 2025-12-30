import { Todo } from "../../domain/Todo";

import { AddTodoUseCase } from "../../aplication/use-cases/AddTodoUseCase";
import { DeleteTodoUseCase } from "../../aplication/use-cases/DeleteTodoUseCase";
import { GetTodoUseCase } from "../../aplication/use-cases/GetTodoUseCase";

import { InMemoryTodoRepo } from "../../infraestructure/InMemoryTodoRepo";

import { useEffect, useState } from "react";



const repo = new InMemoryTodoRepo()
const addUseCase = new AddTodoUseCase(repo);
const getUseCase = new GetTodoUseCase(repo);
const deleteUseCase = new DeleteTodoUseCase(repo);

export const useTodoViewModel = () => {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState("");
  // Si se agregan más parámetros, deben ser manejados aquí con nuevos estados.
  // Ejemplo: const [description, setDescription] = useState("");

  const loadTodos = async () => {
    const data = await getUseCase.execute();
    setTodos(data);
  }

  const handleAdd = async () => {
    try {
      // Si se agregan más parámetros, deben ser pasados al caso de uso.
      // Ejemplo: await addUseCase.execute(text, description);
      await addUseCase.execute(text)
      setText("");
      await loadTodos();

    } catch (e) {
      alert(e instanceof Error ? e.message : "error desconocido ")
    }
  }

  const handleDelete = async (id: string) => {
    await deleteUseCase.execute(id)
    await loadTodos();

  }
  useEffect(() => { loadTodos(); }, [])
  return { setText, text, handleAdd, handleDelete, todos }

}













/* import { useState, useEffect } from 'react';
import { InMemoryTodoRepo } from '../../infraestructure/InMemoryTodoRepo';
import { AddTodoUseCase } from '../../aplication/use-cases/AddTodoUseCase';
import { GetTodoUseCase } from '../../aplication/use-cases/GetTodoUseCase';
import { DeleteTodoUseCase } from '../../aplication/use-cases/DeleteTodoUseCase';
import { Todo } from '../../domain/Todo';

// Instancias (Singleton pobre)
const repo = new InMemoryTodoRepo();
const addUseCase = new AddTodoUseCase(repo);
const getUseCase = new GetTodoUseCase(repo);
const deleteUseCase = new DeleteTodoUseCase(repo);


export const useTodoViewModel = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState('');
  const loadTodos = async () => {
    const data = await getUseCase.execute();
    setTodos(data);
  };
  const handleAdd = async () => {
    try {
      await addUseCase.execute(text);
      setText(''); // Limpiar input
      await loadTodos(); // Refrescar lista
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Error desconocido');
    }
  };
  const handleDelete = async (id: string) => {
    await deleteUseCase.execute(id);
    await loadTodos(); // Refrescar lista
  };
  useEffect(() => { loadTodos(); }, []);
  return { todos, text, setText, handleAdd, handleDelete };
}; */