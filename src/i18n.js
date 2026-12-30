import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ru: { translation: {
    brand: 'Hexlet Chat', login: 'Вход', nickname: 'Ваш ник', username: 'Имя пользователя', password: 'Пароль',
    confirmPassword: 'Подтвердите пароль', signIn: 'Войти', signup: 'Регистрация', register: 'Зарегистрироваться',
    invalidLogin: 'Неверные имя пользователя или пароль', networkError: 'Ошибка сети. Попробуйте ещё раз.',
    usernameTaken: 'Такой пользователь уже существует', usernameLength: 'От 3 до 20 символов',
    passwordLength: 'Не менее 6 символов', passwordMismatch: 'Пароли должны совпадать',
    signOut: 'Выйти', notFound: 'Страница не найдена', home: 'На главную',
    channels: 'Каналы', addChannel: 'Добавить канал', renameChannel: 'Переименовать канал',
    deleteChannel: 'Удалить канал', channelName: 'Имя канала', channelLength: 'От 3 до 20 символов',
    channelExists: 'Такой канал уже существует', operationError: 'Не удалось выполнить операцию',
    deleteConfirm: 'Удалить канал «{{name}}» и его сообщения?', deleteError: 'Не удалось удалить канал',
    cancel: 'Отмена', remove: 'Удалить', add: 'Добавить', save: 'Сохранить', rename: 'Переименовать',
    manageChannel: 'Управление каналом {{name}}', loading: 'Загрузка...', loadError: 'Не удалось загрузить чат',
    offline: 'Нет соединения. Ожидаем восстановления сети.', message: 'Новое сообщение',
    messagePlaceholder: 'Введите сообщение', send: 'Отправить', sendError: 'Не удалось отправить сообщение',
    channelAdded: 'Канал создан', channelRenamed: 'Канал переименован', channelDeleted: 'Канал удалён',
  } },
  en: { translation: {
    brand: 'Hexlet Chat', login: 'Log in', nickname: 'Your nickname', username: 'Username', password: 'Password',
    confirmPassword: 'Confirm password', signIn: 'Log in', signup: 'Sign up', register: 'Sign up',
    invalidLogin: 'Invalid username or password', networkError: 'Network error. Please try again.',
    usernameTaken: 'Username already exists', usernameLength: 'Must be 3 to 20 characters',
    passwordLength: 'At least 6 characters', passwordMismatch: 'Passwords must match',
    signOut: 'Log out', notFound: 'Page not found', home: 'Home',
    channels: 'Channels', addChannel: 'Add channel', renameChannel: 'Rename channel',
    deleteChannel: 'Delete channel', channelName: 'Channel name', channelLength: 'Must be 3 to 20 characters',
    channelExists: 'Channel already exists', operationError: 'Operation failed',
    deleteConfirm: 'Delete channel “{{name}}” and its messages?', deleteError: 'Failed to delete channel',
    cancel: 'Cancel', remove: 'Delete', add: 'Add', save: 'Save', rename: 'Rename',
    manageChannel: 'Manage channel {{name}}', loading: 'Loading...', loadError: 'Failed to load chat',
    offline: 'Offline. Waiting for the connection to return.', message: 'Message',
    messagePlaceholder: 'Enter a message', send: 'Send', sendError: 'Failed to send message',
    channelAdded: 'Channel created', channelRenamed: 'Channel renamed', channelDeleted: 'Channel deleted',
  } },
};

export async function createI18n() {
  const instance = i18n.createInstance();
  await instance.use(initReactI18next).init({
    resources, lng: 'ru', fallbackLng: 'ru', interpolation: { escapeValue: false },
  });
  return instance;
}
