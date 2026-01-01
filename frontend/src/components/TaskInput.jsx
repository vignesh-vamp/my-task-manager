import React, { useState } from 'react';
import { Plus, Flag, Tag as TagIcon } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card } from './ui/Card';

export const TaskInput = ({ onAdd }) => {
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState('low');
    const [category, setCategory] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        onAdd({
            title,
            status: 'todo',
            priority,
            tags: category ? [category] : []
        });

        setTitle('');
        setCategory('');
        setPriority('low');
    };

    return (
        <Card className="mb-8 p-4 shadow-lg border-blue-100">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="What needs to be done?"
                    className="text-lg border-none shadow-none focus-visible:ring-0 px-0 placeholder:text-slate-400"
                    autoFocus
                />

                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <div className="flex gap-2">
                        {/* Priority Selector */}
                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className="text-xs bg-slate-50 border border-slate-200 rounded-md px-2 py-1 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                        >
                            <option value="low">Low Priority</option>
                            <option value="medium">Medium Priority</option>
                            <option value="high">High Priority</option>
                        </select>

                        {/* Simple Category Input (could be better) */}
                        <div className="relative">
                            <TagIcon className="absolute left-2 top-1.5 h-3 w-3 text-slate-400" />
                            <input
                                type="text"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                placeholder="Category"
                                className="text-xs indent-5 bg-slate-50 border border-slate-200 rounded-md px-2 py-1 w-24 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    <Button type="submit" size="sm" className="rounded-full px-6">
                        <Plus className="h-4 w-4 mr-1" />
                        Add Task
                    </Button>
                </div>
            </form>
        </Card>
    );
};
