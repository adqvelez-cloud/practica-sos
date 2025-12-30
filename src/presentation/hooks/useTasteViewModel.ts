import { Taste } from "../../domain/Taste";

import { AddTasteUseCase } from "../../aplication/use-cases/AddTasteUseCase";
import { DeleteTasteUseCase } from "../../aplication/use-cases/DeleteTasteUseCase";
import { GetTasteUseCase } from "../../aplication/use-cases/GetTasteUseCase";
import { UpdateTasteUseCase } from "../../aplication/use-cases/UpdateTasteUseCase";

import { InMemoryTasteRepo } from "../../infraestructure/InMemoryTasteRepo";

import { useEffect, useState } from "react";



const repo = new InMemoryTasteRepo()
const addUseCase = new AddTasteUseCase(repo);
const getUseCase = new GetTasteUseCase(repo);
const deleteUseCase = new DeleteTasteUseCase(repo);
const updateUseCase = new UpdateTasteUseCase(repo);

export const useTasteViewModel = () => {
  const [tastes, setTastes] = useState<Taste[]>([])
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const loadTastes = async () => {
    const data = await getUseCase.execute();
    setTastes(data);
  }

  const handleAdd = async () => {
    try {
      await addUseCase.execute(name, isFavorite, description)
      setName("");
      setDescription("");
      setIsFavorite(false);
      await loadTastes();

    } catch (e) {
      alert(e instanceof Error ? e.message : "error desconocido ")
    }
  }

  const handleDelete = async (id: string) => {
    await deleteUseCase.execute(id)
    await loadTastes();

  }

  const handleEdit = async (id: string) => {
    const taste = tastes.find(t => t.id === id);
    if (taste) {
      setEditingId(id);
      setName(taste.name);
      setDescription(taste.description);
      setIsFavorite(taste.isFavorite);
    }
  }

  const handleUpdate = async () => {
    try {
      if (editingId) {
        await updateUseCase.execute(editingId, name, isFavorite, description)
        setEditingId(null);
        setName("");
        setDescription("");
        setIsFavorite(false);
        await loadTastes();
      }
    } catch (e) {
      alert(e instanceof Error ? e.message : "error desconocido ")
    }
  }

  useEffect(() => { loadTastes(); }, [])
  return {
    name, setName,
    description, setDescription,
    isFavorite, setIsFavorite,
    handleAdd,
    handleDelete,
    handleEdit,
    handleUpdate,
    tastes,
    editingId
  }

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