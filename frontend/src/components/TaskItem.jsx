import React from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Trash2, CheckCircle2, Circle, Calendar, Flag, Tag } from 'lucide-react';
import { cn } from '../utils/cn';

const priorityColors = {
    high: "text-red-600 bg-red-50 border-red-100",
    medium: "text-orange-600 bg-orange-50 border-orange-100",
    low: "text-blue-600 bg-blue-50 border-blue-100",
};

const priorityIcons = {
    high: <Flag className="h-3 w-3 mr-1 fill-current" />,
    medium: <Flag className="h-3 w-3 mr-1 fill-current" />,
    low: <Flag className="h-3 w-3 mr-1" />,
};

export const TaskItem = ({ task, onStatusChange, onDelete }) => {
    const isDone = task.status === 'done';

    return (
        <Card className={cn(
            "group mb-3 hover:shadow-md transition-all duration-200 border-l-4",
            isDone ? "border-l-slate-200 opacity-75" : "border-l-blue-500"
        )}>
            <div className="flex items-start p-4">
                <button
                    onClick={() => onStatusChange(task.id, isDone ? 'todo' : 'done')}
                    className="mr-4 mt-1 focus:outline-none text-slate-400 hover:text-blue-600 transition-colors"
                >
                    {isDone ?
                        <CheckCircle2 className="h-6 w-6 text-green-500" /> :
                        <Circle className="h-6 w-6" />
                    }
                </button>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <h4 className={cn(
                            "text-base font-medium truncate transition-all",
                            isDone ? 'line-through text-slate-500' : 'text-slate-900'
                        )}>
                            {task.title}
                        </h4>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-2">
                        {/* Priority Badge */}
                        {task.priority && (
                            <span className={cn(
                                "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border",
                                priorityColors[task.priority] || priorityColors.low
                            )}>
                                {priorityIcons[task.priority]}
                                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                            </span>
                        )}

                        {/* Date Badge */}
                        <span className="inline-flex items-center text-xs text-slate-500">
                            <Calendar className="h-3 w-3 mr-1" />
                            Today
                        </span>

                        {/* Tags */}
                        {task.tags?.map(tag => (
                            <span key={tag} className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-slate-100 text-slate-600 border border-slate-200">
                                <Tag className="h-3 w-3 mr-1 opacity-50" />
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(task.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-red-500"
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
        </Card>
    );
};
