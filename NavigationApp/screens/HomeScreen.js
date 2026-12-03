import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Головний екран</Text>

      <Text style={styles.section}>Навігація</Text>
      <View style={styles.button}>
        <Button title="Профіль" onPress={() => navigation.navigate('Profile')} />
      </View>
      <View style={styles.button}>
        <Button title="Налаштування" onPress={() => navigation.navigate('Settings')} />
      </View>

      <Text style={styles.section}>Товари</Text>
      <View style={styles.button}>
        <Button
          title="Ноутбук (25 000 грн)"
          onPress={() => navigation.navigate('Details', { name: 'Ноутбук', price: 25000 })}
        />
      </View>
      <View style={styles.button}>
        <Button
          title="Смартфон (15 000 грн)"
          onPress={() => navigation.navigate('Details', { name: 'Смартфон', price: 15000 })}
        />
      </View>
      <View style={styles.button}>
        <Button
          title="Навушники (2 000 грн)"
          onPress={() => navigation.navigate('Details', { name: 'Навушники', price: 2000 })}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  section: { fontSize: 18, marginTop: 15, marginBottom: 8 },
  button: { width: '80%', marginVertical: 5 },
});