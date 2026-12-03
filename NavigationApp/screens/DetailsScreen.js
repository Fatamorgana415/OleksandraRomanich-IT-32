import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { name, price } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Деталі товару</Text>
      <Text style={styles.text}>Назва: {name}</Text>
      <Text style={styles.text}>Ціна: {price} грн</Text>
      <View style={styles.button}>
        <Button title="Назад" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  text: { fontSize: 18, marginBottom: 10 },
  button: { width: '60%', marginTop: 20 },
});