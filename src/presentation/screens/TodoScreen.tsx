import React from 'react';
import { View, TextInput, Button, FlatList, Text, StyleSheet } from 'react-native';
import { styles } from './TodoStyles';
import { useTodoViewModel } from '../hooks/TodoViewModel';
export const TodoScreen = () => {
  // Conectamos con el Hook
  const { todos, text, setText, handleAdd, handleDelete } = useTodoViewModel();
  // Si se agregan más parámetros, deben ser incluidos aquí para ser mostrados o editados.
  // Ejemplo: const { description, setDescription } = useTodoViewModel();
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
            <Text style={styles.itemText}>{item.title}</Text>
            {/* Si se agregan más parámetros, deben ser mostrados aquí. */}
            {/* Ejemplo: <Text style={styles.itemText}>{item.description}</Text> */}
            <Button title="Eliminar" onPress={() => handleDelete(item.id)} />
          </View>
        )}
      />
    </View>
  );
};
