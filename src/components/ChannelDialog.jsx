import { Button, Group, Modal, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { notifications } from '@mantine/notifications';
import { request } from '../api.js';
import { useAuthStore, useChatStore, useStores } from '../store/context.jsx';
import { cleanText } from '../profanity.js';

export default function ChannelDialog({ modal, channels }) {
  const { t } = useTranslation();
  const { token } = useAuthStore();
  const { setModal, setChannel } = useChatStore();
  const { chat } = useStores();
  const client = useQueryClient();
  const channel = channels.find((item) => item.id === modal.id);
  const isNew = modal.type === 'add';
  const isDelete = modal.type === 'delete';
  const form = useForm({
    initialValues: { name: isNew ? '' : channel?.name ?? '' },
    validate: {
      name: (value) => {
        const name = cleanText(value.trim());
        if (name.length < 3 || name.length > 20) return t('channelLength');
        if (channels.some((item) => item.id !== modal.id && item.name.toLowerCase() === name.toLowerCase())) {
          return t('channelExists');
        }
        return null;
      },
    },
  });
  const mutation = useMutation({
    mutationFn: (name) => {
      if (isDelete) return request(`/channels/${modal.id}`, { method: 'DELETE', token });
      return request(isNew ? '/channels' : `/channels/${modal.id}`, {
        method: isNew ? 'POST' : 'PATCH', token, body: { name },
      });
    },
    onSuccess: (result) => {
      notifications.show({ message: t(isDelete ? 'channelDeleted' : isNew ? 'channelAdded' : 'channelRenamed'), color: 'green' });
      if (isNew) setChannel(result.id);
      if (isDelete && chat.getState().channelId === modal.id) setChannel(null);
      client.invalidateQueries({ queryKey: ['channels'] });
      if (isDelete) client.invalidateQueries({ queryKey: ['messages'] });
      setModal(null);
    },
    onError: () => form.setFieldError('name', t('operationError')),
  });
  return (
    <Modal opened onClose={() => setModal(null)} title={t(isDelete ? 'deleteChannel' : isNew ? 'addChannel' : 'renameChannel')}>
      {isDelete ? (
        <>
          <p>{t('deleteConfirm', { name: channel?.name })}</p>
          {mutation.isError && <p>{t('deleteError')}</p>}
          <Group justify="end">
            <Button variant="default" onClick={() => setModal(null)}>{t('cancel')}</Button>
            <Button color="red" loading={mutation.isPending} onClick={() => mutation.mutate()}>{t('remove')}</Button>
          </Group>
        </>
      ) : (
        <form onSubmit={form.onSubmit(({ name }) => mutation.mutate(cleanText(name.trim())))}>
          <TextInput label={t('channelName')} name="name" data-autofocus {...form.getInputProps('name')} />
          <Group justify="end" mt="md">
            <Button variant="default" onClick={() => setModal(null)}>{t('cancel')}</Button>
            <Button type="submit" loading={mutation.isPending}>{t(isNew ? 'add' : 'save')}</Button>
          </Group>
        </form>
      )}
    </Modal>
  );
}
