


import React, { useState, useEffect } from 'react';
import { YStack, XStack, Input, Button, Text, Image, Theme } from 'tamagui';
import * as Google from 'expo-auth-session/providers/google';


export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      alert('Por favor ingresa correo y contraseña');
      return;
    }
    alert('Login exitoso.');
  navigation.replace('Mapa');
  };

  // Google Auth con Expo Auth Session
  const [request, response, promptAsync] = Google.useAuthRequest({
    expoClientId: 'TU_CLIENT_ID_EXPO_GOOGLE',
    androidClientId: 'TU_CLIENT_ID_ANDROID_GOOGLE',
    iosClientId: 'TU_CLIENT_ID_IOS_GOOGLE',
    webClientId: 'TU_CLIENT_ID_WEB_GOOGLE',
  });

  React.useEffect(() => {
    if (response?.type === 'success') {
      alert('¡Login exitoso con Google!');
  navigation.replace('Mapa');
    }
  }, [response]);

  const handleGoogleLogin = () => {
    promptAsync();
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
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }}
            width={90}
            height={90}
            borderRadius={45}
            mb={18}
            bg="#fff"
            borderWidth={2}
            borderColor="#1976D2"
            shadowColor="#1976D2"
            shadowOffset={{ width: 0, height: 2 }}
            shadowOpacity={0.15}
            shadowRadius={8}
            elevation={2}
          />
          <Text fontSize={32} mb={6} fontWeight="700" color="#1976D2" letterSpacing={0.5}>Bienvenido</Text>
          <Text fontSize={18} color="#333" mb={26}>Inicia sesión para continuar</Text>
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
            onPress={handleLogin}
            shadowColor="#1976D2"
            shadowOffset={{ width: 0, height: 2 }}
            shadowOpacity={0.18}
            shadowRadius={6}
            elevation={2}
          >
            <Text color="#fff" fontSize={17} fontWeight="800" letterSpacing={0.5}>Iniciar Sesión</Text>
          </Button>
          <Button
            width="100%"
            bg="#fff"
            borderColor="#ccc"
            borderWidth={1}
            borderRadius={12}
            py={10}
            px={8}
            mb={10}
            onPress={handleGoogleLogin}
            ai="center"
            jc="center"
            fd="row"
            gap={10}
            shadowColor="#000"
            shadowOffset={{ width: 0, height: 2 }}
            shadowOpacity={0.08}
            shadowRadius={2}
            elevation={1}
          >
            <Image
              source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png' }}
              width={28}
              height={28}
              mr={8}
            />
            <Text color="#222" fontSize={16} fontWeight="00">Iniciar sesión con Google</Text>
          </Button>
          <Button
            variant="link"
            mt={12}
            onPress={() => navigation.replace('Register')}
          >
            <Text color="#1976D2" fontSize={16} fontWeight="800" textDecorationLine="underline">
              ¿No tienes cuenta? Regístrate
            </Text>
          </Button>
        </YStack>
      </YStack>
    </Theme>
  );
}


