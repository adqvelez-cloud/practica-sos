import React from 'react';
import { View, TextInput, Button, FlatList, Text, StyleSheet, Switch } from 'react-native';
import { styles } from './TasteStyles';
import { useTasteViewModel } from '../hooks/useTasteViewModel';
export const TasteScreen = () => {
  // Conectamos con el Hook
  const {
    tastes,
    name, setName,
    description, setDescription,
    isFavorite, setIsFavorite,
    handleAdd,
    handleDelete,
    handleEdit,
    handleUpdate,
    editingId
  } = useTasteViewModel();
  return (
    <View style={styles.container}>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Nombre..."
        />
      </View>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={description}
          onChangeText={setDescription}
          placeholder="Descripción..."
        />
      </View>
      <View style={styles.inputRow}>
        <Switch value={isFavorite} onValueChange={setIsFavorite} />
      </View>
      <Button
        title={editingId ? "Actualizar" : "Agregar"}
        onPress={editingId ? handleUpdate : handleAdd}
      />
      <FlatList
        data={tastes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>{item.name}</Text>
            <Text style={styles.itemText}>{item.description}</Text>
            <Text style={styles.itemText}>{item.isFavorite ? "⭐" : ""}</Text>
            <Button title="Editar" onPress={() => handleEdit(item.id)} />
            <Button title="Eliminar" onPress={() => handleDelete(item.id)} />
          </View>
        )}
      />
    </View>
  );
};
