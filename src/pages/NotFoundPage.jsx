import { Container, Text, Title } from '@mantine/core';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <Container py="xl">
      <Title>404</Title>
      <Text>{t('notFound')}</Text>
      <Link to="/">{t('home')}</Link>
    </Container>
  );
}
