"use client";

import { AuthProvider } from '@/context/AuthContext';
import { TaskProvider } from '@/context/TaskContext';

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <TaskProvider>
                {children}
            </TaskProvider>
        </AuthProvider>
    );
}
