import { Button, Container, PasswordInput, Stack, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';

export default function LoginPage() {
  const form = useForm({ initialValues: { username: '', password: '' } });
  return (
    <Container size="xs" py="xl">
      <Title order={1} mb="lg">Вход</Title>
      <form onSubmit={form.onSubmit(() => {})}>
        <Stack>
          <TextInput label="Имя пользователя" name="username" {...form.getInputProps('username')} />
          <PasswordInput label="Пароль" name="password" {...form.getInputProps('password')} />
          <Button type="submit">Войти</Button>
        </Stack>
      </form>
    </Container>
  );
}
