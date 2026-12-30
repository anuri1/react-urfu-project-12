import { Button, Container, PasswordInput, Stack, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { request } from '../api.js';
import { useAuthStore } from '../store/context.jsx';

export default function SignupPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const form = useForm({
    initialValues: { username: '', password: '', confirmPassword: '' },
    validate: {
      username: (value) => value.trim().length < 3 || value.trim().length > 20 ? t('usernameLength') : null,
      password: (value) => value.length < 6 ? t('passwordLength') : null,
      confirmPassword: (value, values) => !value || value !== values.password ? t('passwordMismatch') : null,
    },
  });
  const submit = async ({ username, password }) => {
    try {
      const auth = await request('/signup', { method: 'POST', body: { username: username.trim(), password } });
      setAuth({ token: auth.token, username: username.trim() });
      navigate('/', { replace: true });
    } catch (error) {
      form.setFieldError('username', t(error.status === 409 ? 'usernameTaken' : 'networkError'));
    }
  };
  return (
    <Container size="xs" py="xl">
      <Title order={1} mb="lg">{t('signup')}</Title>
      <form onSubmit={form.onSubmit(submit)}>
        <Stack>
          <TextInput label={t('username')} name="username" required {...form.getInputProps('username')} />
          <PasswordInput label={t('password')} name="password" required {...form.getInputProps('password')} />
          <PasswordInput label={t('confirmPassword')} name="confirmPassword" required {...form.getInputProps('confirmPassword')} />
          <Button type="submit">{t('register')}</Button>
        </Stack>
      </form>
    </Container>
  );
}
