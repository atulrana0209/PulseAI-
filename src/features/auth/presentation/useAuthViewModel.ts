import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, registerSchema, LoginInput, RegisterInput } from '../domain/authSchemas';
import { authRepository } from '../data/authRepository';
import { useAuthStore } from './useAuthStore';

export const useAuthViewModel = () => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const setSession = useAuthStore((s) => s.setSession);

  const loginForm = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const registerForm = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const handleLogin = async (data: LoginInput) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const response = await authRepository.login(data);
      await setSession(response.user, response.accessToken, response.refreshToken);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Login failed. Please check credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (data: RegisterInput) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const response = await authRepository.register(data);
      await setSession(response.user, response.accessToken, response.refreshToken);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    loginForm,
    registerForm,
    handleLogin: loginForm.handleSubmit(handleLogin),
    handleRegister: registerForm.handleSubmit(handleRegister),
    isLoading,
    errorMessage,
  };
};
