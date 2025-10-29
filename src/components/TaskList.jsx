// src/components/TaskList.jsx
import React from 'react';
import { supabase } from '../App';

const TaskList = ({ tasks, onEdit, onDelete, onUpdate, showActions = true }) => {
    const handleStatusChange = async (taskId, newStatus) => {
        try {
            const { error } = await supabase
                .from('tasks')
                .update({ status: newStatus })
                .eq('id', taskId);

            if (error) throw error;
            if (onUpdate) onUpdate();
        } catch (error) {
            console.error('Error updating task status:', error);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed':
                return 'bg-green-100 text-green-800';
            case 'in_progress':
                return 'bg-yellow-100 text-yellow-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'completed':
                return 'Completed';
            case 'in_progress':
                return 'In Progress';
            default:
                return 'Pending';
        }
    };

    if (tasks.length === 0) {
        return (
            <div className="text-center py-8 text-gray-500">
                No tasks found. Create your first task to get started!
            </div>
        );
    }

    return (
        <div className="divide-y divide-gray-200">
            {tasks.map((task) => (
                <div key={task.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-medium text-gray-900">{task.title}</h3>
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
                                    {getStatusText(task.status)}
                                </span>
                            </div>
                            {task.description && (
                                <p className="text-gray-600 text-sm mb-2">{task.description}</p>
                            )}
                            <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                                {task.project && (
                                    <span>Project: {task.project}</span>
                                )}
                                {task.due_date && (
                                    <span>Due: {new Date(task.due_date).toLocaleDateString()}</span>
                                )}
                                <span>Created: {new Date(task.created_at).toLocaleDateString()}</span>
                            </div>
                        </div>

                        {showActions && (
                            <div className="flex items-center gap-2 ml-4">
                                <select
                                    value={task.status}
                                    onChange={(e) => handleStatusChange(task.id, e.target.value)}
                                    className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                >
                                    <option value="pending">Pending</option>
                                    <option value="in_progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>

                                <button
                                    onClick={() => onEdit(task)}
                                    className="text-gray-400 hover:text-indigo-600 transition-colors"
                                >
                                    ✏️
                                </button>

                                <button
                                    onClick={() => onDelete(task.id)}
                                    className="text-gray-400 hover:text-red-600 transition-colors"
                                >
                                    🗑️
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TaskList;