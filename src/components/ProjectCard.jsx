// src/components/ProjectCard.jsx
import React from 'react';

const ProjectCard = ({ project, progress, onEdit, onDelete }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'completed':
                return 'bg-green-100 text-green-800';
            case 'in_progress':
                return 'bg-blue-100 text-blue-800';
            case 'on_hold':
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
            case 'on_hold':
                return 'On Hold';
            default:
                return 'Planning';
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
                        {getStatusText(project.status)}
                    </span>
                </div>

                {project.description && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
                )}

                <div className="space-y-3">
                    {/* Progress Bar */}
                    <div>
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Progress</span>
                            <span>{progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                    </div>

                    {/* Project Meta */}
                    <div className="flex justify-between text-sm text-gray-500">
                        <div className="flex items-center">
                            <span className="mr-2">📅</span>
                            {project.deadline ? (
                                new Date(project.deadline).toLocaleDateString()
                            ) : (
                                'No deadline'
                            )}
                        </div>
                        <div className="flex items-center">
                            <span className="mr-2">🕒</span>
                            {new Date(project.created_at).toLocaleDateString()}
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
                    <button
                        onClick={() => onEdit(project)}
                        className="text-indigo-600 hover:text-indigo-700 text-sm font-medium transition-colors"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => onDelete(project.id)}
                        className="text-red-600 hover:text-red-700 text-sm font-medium transition-colors"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;