import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  Pressable, 
  Alert, 
  ScrollView 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  
  const showGreeting = () => {
    Alert.alert('Вітаю!', 'Ви створили свій перший застосунок!');
  };

  const showAbout = () => {
    Alert.alert(
      'Про застосунок', 
      'Цей мобільний застосунок створено в рамках практичної роботи №1 з React Native. Він демонструє базові компоненти, стилізацію та обробку натискань.'
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.title}>Мій перший мобільний застосунок</Text>

      <Image 
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} 
        style={styles.logo} 
      />

      <View style={styles.infoContainer}>
        <Text style={styles.name}>Романіч Олександра</Text>
        <Text style={styles.group}>Група: IT-32</Text>
        <Text style={styles.description}>
          Це мій перший досвід створення мобільних додатків. Тут я вчуся працювати з Flexbox, стилями та обробкою подій.
        </Text>
      </View>

      <Pressable 
        style={({ pressed }) => [
          styles.button, 
          styles.buttonPrimary,
          pressed && styles.buttonPressed
        ]} 
        onPress={showGreeting}
      >
        <Text style={styles.buttonText}>Привітатися</Text>
      </Pressable>

      <Pressable 
        style={({ pressed }) => [
          styles.button, 
          styles.buttonSecondary,
          pressed && styles.buttonPressed
        ]} 
        onPress={showAbout}
      >
        <Text style={styles.buttonText}>Про застосунок</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#F8FAFC',
    textAlign: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 150,
    height: 150,
    borderRadius: 20,
    marginBottom: 30,
  },
  infoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  name: {
    fontSize: 22,
    fontWeight: '600',
    color: '#38BDF8',
    marginBottom: 8,
  },
  group: {
    fontSize: 18,
    color: '#FBBF24',
    marginBottom: 15,
  },
  description: {
    fontSize: 15,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    width: '80%',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonPrimary: {
    backgroundColor: '#0EA5E9',
  },
  buttonSecondary: {
    backgroundColor: '#10B981',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});