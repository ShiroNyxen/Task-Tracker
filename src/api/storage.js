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