// src/pages/Projects.jsx
import React, { useState, useEffect } from 'react';
import { supabase } from '../App';
import ProjectCard from '../components/ProjectCard';
import ProjectForm from '../components/ProjectForm';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);

            // Fetch projects
            const { data: projectsData, error: projectsError } = await supabase
                .from('projects')
                .select('*')
                .order('created_at', { ascending: false });

            if (projectsError) throw projectsError;

            // Fetch tasks for progress calculation
            const { data: tasksData, error: tasksError } = await supabase
                .from('tasks')
                .select('*');

            if (tasksError) throw tasksError;

            setProjects(projectsData || []);
            setTasks(tasksData || []);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const calculateProjectProgress = (projectId) => {
        const projectTasks = tasks.filter(task => task.project_id === projectId);
        if (projectTasks.length === 0) return 0;

        const completedTasks = projectTasks.filter(task => task.status === 'completed').length;
        return Math.round((completedTasks / projectTasks.length) * 100);
    };

    const handleCreateProject = () => {
        setEditingProject(null);
        setShowForm(true);
    };

    const handleEditProject = (project) => {
        setEditingProject(project);
        setShowForm(true);
    };

    const handleDeleteProject = async (projectId) => {
        if (!confirm('Are you sure you want to delete this project? All related tasks will be unassigned.')) return;

        try {
            const { error } = await supabase
                .from('projects')
                .delete()
                .eq('id', projectId);

            if (error) throw error;
            fetchData();
        } catch (error) {
            console.error('Error deleting project:', error);
        }
    };

    const handleFormSubmit = async (projectData) => {
        try {
            if (editingProject) {
                // Update existing project
                const { error } = await supabase
                    .from('projects')
                    .update(projectData)
                    .eq('id', editingProject.id);

                if (error) throw error;
            } else {
                // Create new project
                const { error } = await supabase
                    .from('projects')
                    .insert([{
                        ...projectData,
                        created_at: new Date().toISOString()
                    }]);

                if (error) throw error;
            }

            setShowForm(false);
            setEditingProject(null);
            fetchData();
        } catch (error) {
            console.error('Error saving project:', error);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
                    <p className="text-gray-600">Manage your projects and track progress</p>
                </div>
                <button
                    onClick={handleCreateProject}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center"
                >
                    <span className="mr-2">+</span> New Project
                </button>
            </div>

            {/* Projects Grid */}
            {projects.length === 0 ? (
                <div className="text-center py-12">
                    <div className="text-gray-400 text-6xl mb-4">📁</div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h3>
                    <p className="text-gray-500 mb-4">Create your first project to get started</p>
                    <button
                        onClick={handleCreateProject}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                        Create Project
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            progress={calculateProjectProgress(project.id)}
                            onEdit={handleEditProject}
                            onDelete={handleDeleteProject}
                        />
                    ))}
                </div>
            )}

            {/* Project Form Modal */}
            {showForm && (
                <ProjectForm
                    project={editingProject}
                    onSubmit={handleFormSubmit}
                    onCancel={() => {
                        setShowForm(false);
                        setEditingProject(null);
                    }}
                />
            )}
        </div>
    );
};

export default Projects;