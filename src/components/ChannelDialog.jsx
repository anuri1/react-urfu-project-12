import { Button, Group, Modal, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from '../api.js';
import { useAuthStore } from '../store/auth.js';
import { useChatStore } from '../store/chat.js';

export default function ChannelDialog({ modal, channels }) {
  const { token } = useAuthStore();
  const { setModal, setChannel } = useChatStore();
  const client = useQueryClient();
  const channel = channels.find((item) => item.id === modal.id);
  const isNew = modal.type === 'add';
  const isDelete = modal.type === 'delete';
  const form = useForm({
    initialValues: { name: isNew ? '' : channel?.name ?? '' },
    validate: {
      name: (value) => {
        const name = value.trim();
        if (name.length < 3 || name.length > 20) return 'От 3 до 20 символов';
        if (channels.some((item) => item.id !== modal.id && item.name.toLowerCase() === name.toLowerCase())) {
          return 'Такой канал уже существует';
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
      if (isNew) setChannel(result.id);
      if (isDelete && useChatStore.getState().channelId === modal.id) setChannel(null);
      client.invalidateQueries({ queryKey: ['channels'] });
      if (isDelete) client.invalidateQueries({ queryKey: ['messages'] });
      setModal(null);
    },
    onError: () => form.setFieldError('name', 'Не удалось выполнить операцию'),
  });
  return (
    <Modal opened onClose={() => setModal(null)} title={isDelete ? 'Удалить канал' : isNew ? 'Добавить канал' : 'Переименовать канал'}>
      {isDelete ? (
        <>
          <p>Удалить канал «{channel?.name}» и его сообщения?</p>
          {mutation.isError && <p>Не удалось удалить канал</p>}
          <Group justify="end">
            <Button variant="default" onClick={() => setModal(null)}>Отмена</Button>
            <Button color="red" loading={mutation.isPending} onClick={() => mutation.mutate()}>Удалить</Button>
          </Group>
        </>
      ) : (
        <form onSubmit={form.onSubmit(({ name }) => mutation.mutate(name.trim()))}>
          <TextInput label="Название канала" name="name" data-autofocus {...form.getInputProps('name')} />
          <Group justify="end" mt="md">
            <Button variant="default" onClick={() => setModal(null)}>Отмена</Button>
            <Button type="submit" loading={mutation.isPending}>{isNew ? 'Добавить' : 'Сохранить'}</Button>
          </Group>
        </form>
      )}
    </Modal>
  );
}
