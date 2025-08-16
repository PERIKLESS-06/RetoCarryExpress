import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { YStack, Input, Button, Text, Theme } from 'tamagui';
import { Alert } from 'react-native';

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor ingresa correo y contraseña');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    try {
      const usersRaw = await AsyncStorage.getItem('users');
      const users = usersRaw ? JSON.parse(usersRaw) : {};
      if (users[email]) {
        Alert.alert('Error', 'El correo ya está registrado.');
        return;
      }
      users[email] = password;
      await AsyncStorage.setItem('users', JSON.stringify(users));
      Alert.alert('Registro exitoso', '¡Bienvenido!');
      navigation.replace('Mapa');
    } catch (e) {
      Alert.alert('Error', 'No se pudo registrar el usuario.');
    }
  };

  return (
    <Theme name="light">
      <YStack f={1} bg={{ linear: ['#1976D2', '#64b5f6'] }} jc="center" ai="center">
        <YStack
          w={370}
          maxWidth="90%"
          bg="rgba(255,255,255,0.92)"
          p={28}
          borderRadius={22}
          shadowColor="#000"
          shadowOffset={{ width: 0, height: 8 }}
          shadowOpacity={0.18}
          shadowRadius={18}
          elevation={8}
          ai="center"
        >
          <Text fontSize={28} mb={10} fontWeight="700" color="#1976D2">Crear cuenta</Text>
          <Input
            width="100%"
            height={50}
            borderColor="#1976D2"
            borderWidth={1.5}
            borderRadius={12}
            mb={16}
            px={16}
            fontSize={18}
            bg="#f5f8ff"
            color="#222"
            placeholder="Correo electrónico"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholderTextColor="#888"
          />
          <Input
            width="100%"
            height={50}
            borderColor="#1976D2"
            borderWidth={1.5}
            borderRadius={12}
            mb={22}
            px={16}
            fontSize={18}
            bg="#f5f8ff"
            color="#222"
            placeholder="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholderTextColor="#888"
          />
          <Button
            width="100%"
            bg="#1976D2"
            py={10}
            px={18}
            borderRadius={12}
            ai="center"
            jc="center"
            mb={16}
            onPress={handleRegister}
            shadowColor="#1976D2"
            shadowOffset={{ width: 0, height: 2 }}
            shadowOpacity={0.18}
            shadowRadius={6}
            elevation={2}
          >
            <Text color="#fff" fontSize={17} fontWeight="800">Registrarse</Text>
          </Button>
          <Button
            variant="link"
            mt={10}
            onPress={() => navigation.replace('Login')}
          >
            <Text color="#1976D2" fontSize={16} fontWeight="800" textDecorationLine="underline">
              ¿Ya tienes cuenta? Inicia sesión
            </Text>
          </Button>
        </YStack>
      </YStack>
    </Theme>
  );
}


