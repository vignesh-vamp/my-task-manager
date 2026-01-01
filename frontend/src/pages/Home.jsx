import React from 'react';
import { useTaskStore } from '../store/useTaskStore';
import { TaskInput } from '../components/TaskInput';
import { TaskItem } from '../components/TaskItem';
import { CheckCircle2, ListTodo, Calendar, Settings } from 'lucide-react';
import { cn } from '../utils/cn';

export const Home = () => {
    const { tasks, addTask, updateTaskStatus, deleteTask } = useTaskStore();

    const todoTasks = tasks.filter(t => t.status === 'todo');
    const doneTasks = tasks.filter(t => t.status === 'done');

    const progress = tasks.length > 0 ? Math.round((doneTasks.length / tasks.length) * 100) : 0;

    const SidebarItem = ({ icon: Icon, label, active, count }) => (
        <div className={cn(
            "flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer mb-1 transition-colors",
            active ? "bg-blue-50 text-blue-700 font-medium" : "text-slate-600 hover:bg-slate-100"
        )}>
            <div className="flex items-center gap-3">
                <Icon className="h-4 w-4" />
                <span className="text-sm">{label}</span>
            </div>
            {count !== undefined && (
                <span className="text-xs bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">{count}</span>
            )}
        </div>
    );

    return (
        <div className="flex min-h-screen bg-white">
            {/* Sidebar */}
            <aside className="w-64 border-r border-slate-100 p-6 hidden md:block">
                <div className="flex items-center gap-2 mb-8 px-2">
                    <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <CheckCircle2 className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-bold text-lg text-slate-800">TaskFlow</span>
                </div>

                <nav>
                    <div className="mb-6">
                        <p className="px-3 text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">Overview</p>
                        <SidebarItem icon={ListTodo} label="All Tasks" active count={todoTasks.length} />
                        <SidebarItem icon={Calendar} label="Today" />
                        <SidebarItem icon={CheckCircle2} label="Completed" count={doneTasks.length} />
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 bg-slate-50/50">
                <div className="max-w-3xl mx-auto p-8 lg:p-12">
                    <header className="mb-8">
                        <div className="flex items-center justify-between mb-2">
                            <h1 className="text-3xl font-bold text-slate-900">Today's Tasks</h1>
                            <span className="text-slate-500 text-sm font-medium">
                                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                            </span>
                        </div>

                        {/* Progress Bar */}
                        <div className="flex items-center gap-4 mt-4">
                            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-blue-500 transition-all duration-500 ease-out"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <span className="text-xs font-medium text-slate-500 whitespace-nowrap">{progress}% Done</span>
                        </div>
                    </header>

                    <TaskInput onAdd={addTask} />

                    <div className="space-y-8">
                        <section>
                            <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-500 mb-4">
                                In Progress
                                <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full text-xs">{todoTasks.length}</span>
                            </h2>
                            {todoTasks.length === 0 && (
                                <div className="text-center py-12 bg-white rounded-lg border border-dashed border-slate-200">
                                    <p className="text-slate-400 text-sm">All caught up! Add a new task to get started.</p>
                                </div>
                            )}
                            <div className="space-y-2">
                                {todoTasks.map(task => (
                                    <TaskItem
                                        key={task.id}
                                        task={task}
                                        onStatusChange={updateTaskStatus}
                                        onDelete={deleteTask}
                                    />
                                ))}
                            </div>
                        </section>

                        {doneTasks.length > 0 && (
                            <section>
                                <h2 className="text-sm font-semibold text-slate-500 mb-4">Completed</h2>
                                <div className="space-y-2 opacity-75">
                                    {doneTasks.map(task => (
                                        <TaskItem
                                            key={task.id}
                                            task={task}
                                            onStatusChange={updateTaskStatus}
                                            onDelete={deleteTask}
                                        />
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};
