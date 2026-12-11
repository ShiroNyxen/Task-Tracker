/**потом база */
const USERS_KEY = 'tt_users';
const TASKS_KEY = 'tt_tasks';
const SESSION_KEY = 'tt_session';

export const storage = {
    getUsers() {
        return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  },
    saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },
    getTasks() {
        return JSON.parse(localStorage.getItem(TASKS_KEY) || '[]');
  },
    saveTasks(tasks) {
        localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  },
    getSession() {
        return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  },
    setSession(session) {
        if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
        else localStorage.removeItem(SESSION_KEY);
  },
};

const DEMO_EMAIL = 'demo@example.com';
const DEMO_PASSWORD = 'demo1234';

export function seedDemoData() {
  const users = storage.getUsers();
  if (users.some((u) => u.email === DEMO_EMAIL)) return;

  const demoUser = { id: 'demo-user', email: DEMO_EMAIL, password: DEMO_PASSWORD };
  storage.saveUsers([...users, demoUser]);

  const now = new Date();
  const dayAgo = new Date(now.getTime() - 86400000).toISOString();

    const demoTasks = [
    {
      id: 'task-1',
      userId: demoUser.id,
      title: 'Подготовить отчёт',
      description: 'Собрать данные за неделю',
      createdAt: dayAgo,
      done: false,
    },
    {
      id: 'task-2',
      userId: demoUser.id,
      title: 'Отправить письмо',
      description: '',
      createdAt: new Date(now.getTime() - 2 * 86400000).toISOString(),
      done: true,
    },
  ];
  storage.saveTasks([...storage.getTasks(), ...demoTasks]);
}

export { DEMO_EMAIL, DEMO_PASSWORD };