"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Task, mockServer } from '@/services/mockServer';
import { useAuth } from './AuthContext';

interface TaskContextType {
    tasks: Task[];
    loading: boolean;
    error: string | null;
    fetchTasks: () => Promise<void>;
    addTask: (task: Omit<Task, 'id'>) => Promise<void>;
    editTask: (id: string, updates: Partial<Task>) => Promise<void>;
    removeTask: (id: string) => Promise<void>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Fetch tasks when user logs in
    useEffect(() => {
        if (user) {
            fetchTasks();
        } else {
            setTasks([]);
        }
    }, [user]);

    const fetchTasks = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await mockServer.getTasks(user?.id);
            setTasks(data);
        } catch (err) {
            setError('Failed to fetch tasks');
        } finally {
            setLoading(false);
        }
    };

    const addTask = async (taskData: Omit<Task, 'id'>) => {
        setLoading(true);
        setError(null);
        try {
            const newTask = await mockServer.createTask({ ...taskData, userId: user?.id || '' });
            setTasks(prev => [newTask, ...prev]);
        } catch (err) {
            setError('Failed to add task');
        } finally {
            setLoading(false);
        }
    };

    const editTask = async (id: string, updates: Partial<Task>) => {
        setLoading(true);
        setError(null);
        try {
            const updatedTask = await mockServer.updateTask(id, updates);
            setTasks(prev => prev.map(t => t.id === id ? updatedTask : t));
        } catch (err) {
            setError('Failed to update task');
        } finally {
            setLoading(false);
        }
    };

    const removeTask = async (id: string) => {
        setLoading(true);
        setError(null);
        try {
            await mockServer.deleteTask(id);
            setTasks(prev => prev.filter(t => t.id !== id));
        } catch (err) {
            setError('Failed to delete task');
        } finally {
            setLoading(false);
        }
    };

    return (
        <TaskContext.Provider
            value={{
                tasks,
                loading,
                error,
                fetchTasks,
                addTask,
                editTask,
                removeTask
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    const context = useContext(TaskContext);
    if (context === undefined) {
        throw new Error('useTasks must be used within a TaskProvider');
    }
    return context;
}
