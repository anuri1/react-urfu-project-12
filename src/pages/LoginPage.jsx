import { Anchor, Button, Container, PasswordInput, Stack, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { request } from '../api.js';
import { useAuthStore } from '../store/context.jsx';

export default function LoginPage() {
  const { t } = useTranslation();
  const form = useForm({ initialValues: { username: '', password: '' } });
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const submit = async (values) => {
    form.clearErrors();
    try {
      const auth = await request('/login', { method: 'POST', body: values });
      setAuth({ token: auth.token, username: values.username });
      navigate('/', { replace: true });
    } catch (error) {
      form.setFieldError('password', t(error.status === 401 ? 'invalidLogin' : 'networkError'));
    }
  };
  return (
    <Container size="xs" py="xl">
      <Title order={1} mb="lg">{t('login')}</Title>
      <form onSubmit={form.onSubmit(submit)}>
        <Stack>
          <TextInput label={t('nickname')} name="username" {...form.getInputProps('username')} />
          <PasswordInput label={t('password')} name="password" {...form.getInputProps('password')} />
          <Button type="submit">{t('signIn')}</Button>
        </Stack>
      </form>
      <Anchor component={Link} to="/signup" mt="md" display="inline-block">{t('signup')}</Anchor>
    </Container>
  );
}
