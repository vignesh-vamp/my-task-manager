import { create } from 'zustand';

export const useTaskStore = create((set) => ({
    tasks: [],

    addTask: (task) => set((state) => ({
        tasks: [...state.tasks, { ...task, id: Date.now().toString(), createdAt: new Date() }]
    })),

    updateTaskStatus: (id, status) => set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? { ...t, status } : t))
    })),

    deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id)
    })),
}));
