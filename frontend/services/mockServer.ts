import { MOCK_DELAY } from '@/utils/constants';

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'user';
}

export interface Task {
    id: string;
    title: string;
    status: 'Todo' | 'In Progress' | 'Done';
    priority: 'Low' | 'Medium' | 'High';
    dueDate: string;
    userId: string;
}

// Initial Mock Data
let users: User[] = [
    { id: '1', name: 'Demo User', email: 'user@demo.com', role: 'user' },
    { id: '2', name: 'Admin User', email: 'admin@demo.com', role: 'admin' },
];

let tasks: Task[] = [
    {
        id: '1',
        title: 'Set up CI/CD pipeline',
        status: 'Done',
        priority: 'Medium',
        dueDate: 'Feb 8, 2026',
        userId: '1',
    },
    {
        id: '2',
        title: 'Write unit tests for auth module',
        status: 'Done',
        priority: 'Low',
        dueDate: 'Feb 9, 2026',
        userId: '1',
    },
    {
        id: '3',
        title: 'Code review for PR #142',
        status: 'Done',
        priority: 'Low',
        dueDate: 'Feb 10, 2026',
        userId: '1',
    },
    {
        id: '4',
        title: 'Design system update',
        status: 'Todo',
        priority: 'High',
        dueDate: 'Feb 15, 2026',
        userId: '1',
    },
];

const simulateDelay = async <T>(data: T): Promise<T> => {
    return new Promise((resolve) => setTimeout(() => resolve(data), MOCK_DELAY));
};

export const mockServer = {
    login: async (email: string) => {
        const user = users.find((u) => u.email === email);
        if (user) {
            return simulateDelay({ token: 'mock-jwt-token-' + user.id, user });
        }
        throw new Error('Invalid credentials');
    },

    register: async (name: string, email: string) => {
        const existing = users.find((u) => u.email === email);
        if (existing) throw new Error('User already exists');

        const newUser: User = {
            id: String(Date.now()),
            name,
            email,
            role: 'user'
        };
        users.push(newUser);
        return simulateDelay({ token: 'mock-jwt-token-' + newUser.id, user: newUser });
    },

    getTasks: async (userId?: string) => {
        // In a real app, we'd filter by userId, but for local mock we can return all or filter
        return simulateDelay(tasks);
    },

    createTask: async (task: Omit<Task, 'id'>) => {
        const newTask = { ...task, id: String(Date.now()) };
        tasks = [newTask, ...tasks];
        return simulateDelay(newTask);
    },

    updateTask: async (id: string, updates: Partial<Task>) => {
        tasks = tasks.map((t) => (t.id === id ? { ...t, ...updates } : t));
        const updatedTask = tasks.find((t) => t.id === id);
        return simulateDelay(updatedTask!);
    },

    deleteTask: async (id: string) => {
        tasks = tasks.filter((t) => t.id !== id);
        return simulateDelay({ success: true });
    }
};
