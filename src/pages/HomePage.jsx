import { ActionIcon, Box, Button, Flex, Group, Menu, Notification, ScrollArea, Stack, Text, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { notifications } from '@mantine/notifications';
import { request } from '../api.js';
import { useAuthStore, useChatStore, useStores } from '../store/context.jsx';
import ChannelDialog from '../components/ChannelDialog.jsx';
import { cleanText } from '../profanity.js';

export default function HomePage({ socket }) {
  const { t } = useTranslation();
  const { token, username } = useAuthStore();
  const { channelId, setChannel, modal, setModal, notice, setNotice } = useChatStore();
  const { chat } = useStores();
  const client = useQueryClient();
  const [online, setOnline] = useState(navigator.onLine);
  const channels = useQuery({ queryKey: ['channels'], queryFn: () => request('/channels', { token }) });
  const messages = useQuery({ queryKey: ['messages'], queryFn: () => request('/messages', { token }) });
  const defaultChannel = channels.data?.find((channel) => channel.name.toLowerCase() === 'general') ?? channels.data?.[0];
  const currentId = channelId ?? defaultChannel?.id;
  const current = channels.data?.find((channel) => channel.id === currentId);
  const form = useForm({ initialValues: { body: '' } });
  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(null), 12000);
    return () => window.clearTimeout(timer);
  }, [notice, setNotice]);
  useEffect(() => {
    const addMessage = (message) => client.setQueryData(['messages'], (old) => {
      if (!old || old.some((item) => item.id === message.id)) return old;
      return [...old, message];
    });
    const updateMessage = (message) => client.setQueryData(['messages'], (old) =>
      old?.map((item) => item.id === message.id ? message : item));
    const removeMessage = ({ id }) => client.setQueryData(['messages'], (old) =>
      old?.filter((item) => item.id !== id));
    const addChannel = () => client.invalidateQueries({ queryKey: ['channels'] });
    const removeChannel = ({ id }) => {
      if (chat.getState().channelId === id) chat.getState().setChannel(null);
      client.invalidateQueries({ queryKey: ['channels'] });
      client.invalidateQueries({ queryKey: ['messages'] });
    };
    const goOffline = () => {
      setOnline(false);
      notifications.show({ id: 'offline', message: t('offline'), color: 'orange' });
    };
    const goOnline = () => {
      setOnline(true);
      client.invalidateQueries({ queryKey: ['messages'] });
      client.invalidateQueries({ queryKey: ['channels'] });
    };
    socket?.on('newMessage', addMessage);
    socket?.on('renameMessage', updateMessage);
    socket?.on('removeMessage', removeMessage);
    socket?.on('newChannel', addChannel);
    socket?.on('renameChannel', addChannel);
    socket?.on('removeChannel', removeChannel);
    socket?.on('connect', goOnline);
    window.addEventListener('offline', goOffline);
    window.addEventListener('online', goOnline);
    return () => {
      socket?.off('newMessage', addMessage);
      socket?.off('renameMessage', updateMessage);
      socket?.off('removeMessage', removeMessage);
      socket?.off('newChannel', addChannel);
      socket?.off('renameChannel', addChannel);
      socket?.off('removeChannel', removeChannel);
      socket?.off('connect', goOnline);
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('online', goOnline);
    };
  }, [chat, client, socket, t]);
  useEffect(() => {
    if (channels.isError || messages.isError) {
      notifications.show({ id: 'chat-load-error', message: t('loadError'), color: 'red' });
    }
  }, [channels.isError, messages.isError, t]);
  const send = useMutation({
    mutationFn: (body) => request('/messages', {
      method: 'POST', token, body: { body, channelId: currentId, username },
    }),
    onSuccess: () => {
      form.reset();
      client.invalidateQueries({ queryKey: ['messages'] });
    },
    onError: () => form.setFieldError('body', t('sendError')),
  });
  const submit = ({ body }) => {
    if (body.trim() && currentId) send.mutate(cleanText(body.trim()));
  };

  if (channels.isLoading || messages.isLoading) return <Text p="xl">{t('loading')}</Text>;
  if (channels.isError || messages.isError) return <Text c="red" p="xl">{t('loadError')}</Text>;
  const visible = (messages.data ?? []).filter((message) => message.channelId === currentId);
  return (
    <Flex h="calc(100dvh - 60px)" align="stretch" gap={0}>
      {notice && (
        <Box style={{ position: 'fixed', top: 16, right: 16, zIndex: 500 }}>
          <Notification color="green" onClose={() => setNotice(null)}>{notice}</Notification>
        </Box>
      )}
      <Box w={{ base: 150, sm: 260 }} bg="gray.1" p="md">
        <Group justify="space-between" mb="md" wrap="nowrap">
          <Title order={3}>{t('channels')}</Title>
          <ActionIcon aria-label="+" title={t('addChannel')} onClick={() => setModal({ type: 'add' })}>+</ActionIcon>
        </Group>
        <ScrollArea h="calc(100% - 45px)">
          <Stack gap={2}>
            {(channels.data ?? []).map((channel) => (
              <Group key={channel.id} gap={4} wrap="nowrap">
                <Button flex={1} justify="start" variant={channel.id === currentId ? 'light' : 'subtle'}
                  onClick={() => setChannel(channel.id)}># {channel.name}</Button>
                {channel.removable && (
                  <Menu withinPortal>
                    <Menu.Target>
                      <ActionIcon variant="subtle" aria-label={t('manageChannel', { name: channel.name })}
                        onClick={(event) => event.stopPropagation()}>⋮</ActionIcon>
                    </Menu.Target>
                    <Menu.Dropdown>
                      <Menu.Item onClick={(event) => { event.stopPropagation(); setModal({ type: 'rename', id: channel.id }); }}>{t('rename')}</Menu.Item>
                      <Menu.Item color="red" onClick={(event) => { event.stopPropagation(); setModal({ type: 'delete', id: channel.id }); }}>{t('remove')}</Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                )}
              </Group>
            ))}
          </Stack>
        </ScrollArea>
      </Box>
      <Flex direction="column" flex={1} miw={0} p="md" gap="md">
        <Group justify="space-between">
          <Title order={3}>{current?.name ?? ''}</Title>
        </Group>
        <ScrollArea flex={1}>
          <Stack gap="xs">
            {visible.map((message) => (
              <Text key={message.id} style={{ overflowWrap: 'anywhere' }}><Text span fw={700}>{message.username}: </Text>{cleanText(message.body)}</Text>
            ))}
          </Stack>
        </ScrollArea>
        {!online && <Text c="orange">{t('offline')}</Text>}
        <form onSubmit={form.onSubmit(submit)}>
          <Group align="start" wrap="nowrap">
            <TextInput flex={1} placeholder={t('messagePlaceholder')} aria-label={t('message')} {...form.getInputProps('body')} />
            <Button type="submit" loading={send.isPending} disabled={!currentId || !online}>{t('send')}</Button>
          </Group>
        </form>
      </Flex>
      {modal && <ChannelDialog key={`${modal.type}-${modal.id ?? 'new'}`} modal={modal} channels={channels.data ?? []} />}
    </Flex>
  );
}
