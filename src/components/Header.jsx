import { Anchor, Button, Group } from '@mantine/core';
import { Link, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../store/auth.js';
import { useChatStore } from '../store/chat.js';

export default function Header() {
  const { t } = useTranslation();
  const { token, logout } = useAuthStore();
  const navigate = useNavigate();
  const client = useQueryClient();
  const signOut = () => {
    logout();
    useChatStore.setState({ channelId: null, modal: null });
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
