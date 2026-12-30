import { Button, Container, PasswordInput, Stack, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useNavigate } from 'react-router-dom';
import { request } from '../api.js';
import { useAuthStore } from '../store/auth.js';

export default function SignupPage() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const form = useForm({
    initialValues: { username: '', password: '', confirmPassword: '' },
    validate: {
      username: (value) => value.trim().length < 3 || value.trim().length > 20 ? 'От 3 до 20 символов' : null,
      password: (value) => value.length < 6 ? 'Не менее 6 символов' : null,
      confirmPassword: (value, values) => !value || value !== values.password ? 'Пароли должны совпадать' : null,
    },
  });
  const submit = async ({ username, password }) => {
    try {
      const auth = await request('/signup', { method: 'POST', body: { username: username.trim(), password } });
      setAuth({ token: auth.token, username: username.trim() });
      navigate('/', { replace: true });
    } catch (error) {
      form.setFieldError('username', error.status === 409 ? 'Имя пользователя уже занято' : 'Ошибка сети. Попробуйте ещё раз.');
    }
  };
  return (
    <Container size="xs" py="xl">
      <Title order={1} mb="lg">Регистрация</Title>
      <form onSubmit={form.onSubmit(submit)}>
        <Stack>
          <TextInput label="Имя пользователя" name="username" required {...form.getInputProps('username')} />
          <PasswordInput label="Пароль" name="password" required {...form.getInputProps('password')} />
          <PasswordInput label="Подтверждение пароля" name="confirmPassword" required {...form.getInputProps('confirmPassword')} />
          <Button type="submit">Зарегистрироваться</Button>
        </Stack>
      </form>
    </Container>
  );
}
