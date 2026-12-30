import { Container, Text, Title } from '@mantine/core';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <Container py="xl">
      <Title>404</Title>
      <Text>Страница не найдена</Text>
      <Link to="/">На главную</Link>
    </Container>
  );
}
