import { Anchor, Button, Group } from '@mantine/core';
import { Link, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAuthStore, useChatStore } from '../store/context.jsx';

export default function Header() {
  const { t } = useTranslation();
  const { token, logout } = useAuthStore();
  const resetChat = useChatStore((state) => state.reset);
  const navigate = useNavigate();
  const client = useQueryClient();
  const signOut = () => {
    logout();
    resetChat();
    client.clear();
    navigate('/login', { replace: true });
  };
  return (
    <Group component="header" h={60} px="md" justify="space-between" bg="gray.0">
      <Anchor component={Link} to="/" fw={700} size="xl">{t('brand')}</Anchor>
      {token && <Button variant="subtle" onClick={signOut}>{t('signOut')}</Button>}
    </Group>
  );
}
