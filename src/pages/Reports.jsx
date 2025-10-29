// src/pages/Reports.jsx
import React, { useState, useEffect } from 'react';
import { supabase } from '../App';
import ProductivityChart from '../components/ProductivityChart';
import TimeDistributionChart from '../components/TimeDistributionChart';

const Reports = () => {
    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);
    const [timeRange, setTimeRange] = useState('week');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, [timeRange]);

    const fetchData = async () => {
        try {
            setLoading(true);

            // Calculate date range based on selected time range
            const now = new Date();
            let startDate = new Date();

            switch (timeRange) {
                case 'week':
                    startDate.setDate(now.getDate() - 7);
                    break;
                case 'month':
                    startDate.setMonth(now.getMonth() - 1);
                    break;
                case 'quarter':
                    startDate.setMonth(now.getMonth() - 3);
                    break;
                default:
                    startDate.setDate(now.getDate() - 7);
            }

            // Fetch tasks within date range
            const { data: tasksData, error: tasksError } = await supabase
                .from('tasks')
                .select('*')
                .gte('created_at', startDate.toISOString())
                .order('created_at', { ascending: false });

            if (tasksError) throw tasksError;

            // Fetch projects
            const { data: projectsData, error: projectsError } = await supabase
                .from('projects')
                .select('*');

            if (projectsError) throw projectsError;

            setTasks(tasksData || []);
            setProjects(projectsData || []);
        } catch (error) {
            console.error('Error fetching reports data:', error);
        } finally {
            setLoading(false);
        }
    };

    const calculateStats = () => {
        const totalTasks = tasks.length;
        const completedTasks = tasks.filter(task => task.status === 'completed').length;
        const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

        const avgCompletionTime = calculateAverageCompletionTime();
        const projectDistribution = calculateProjectDistribution();

        return {
            totalTasks,
            completedTasks,
            completionRate,
            avgCompletionTime,
            projectDistribution,
        };
    };

    const calculateAverageCompletionTime = () => {
        const completedTasks = tasks.filter(task =>
            task.status === 'completed' && task.created_at && task.updated_at
        );

        if (completedTasks.length === 0) return 0;

        const totalTime = completedTasks.reduce((acc, task) => {
            const created = new Date(task.created_at);
            const updated = new Date(task.updated_at);
            return acc + (updated - created);
        }, 0);

        return Math.round(totalTime / completedTasks.length / (1000 * 60 * 60 * 24)); // Convert to days
    };

    const calculateProjectDistribution = () => {
        const distribution = {};

        tasks.forEach(task => {
            const projectName = task.project || 'No Project';
            distribution[projectName] = (distribution[projectName] || 0) + 1;
        });

        return Object.entries(distribution).map(([name, count]) => ({
            name,
            count,
            percentage: Math.round((count / tasks.length) * 100)
        }));
    };

    const stats = calculateStats();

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
                    <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
                    <p className="text-gray-600">Track your productivity and performance</p>
                </div>

                <select
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                    <option value="week">Last 7 Days</option>
                    <option value="month">Last 30 Days</option>
                    <option value="quarter">Last 3 Months</option>
                </select>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <div className="flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <span className="text-blue-600 text-xl">📊</span>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Total Tasks</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.totalTasks}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6">
                    <div className="flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <span className="text-green-600 text-xl">✅</span>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Completion Rate</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.completionRate}%</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6">
                    <div className="flex items-center">
                        <div className="p-2 bg-purple-100 rounded-lg">
                            <span className="text-purple-600 text-xl">⏱️</span>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Avg. Completion</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.avgCompletionTime}d</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6">
                    <div className="flex items-center">
                        <div className="p-2 bg-indigo-100 rounded-lg">
                            <span className="text-indigo-600 text-xl">🎯</span>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-600">Completed</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.completedTasks}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Productivity Trend</h2>
                    <ProductivityChart tasks={tasks} timeRange={timeRange} />
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Task Distribution</h2>
                    <TimeDistributionChart distribution={stats.projectDistribution} />
                </div>
            </div>

            {/* Detailed Breakdown */}
            <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Project Breakdown</h2>
                <div className="space-y-4">
                    {stats.projectDistribution.map((project, index) => (
                        <div key={index} className="flex items-center justify-between">
                            <div className="flex items-center">
                                <div
                                    className="w-3 h-3 rounded-full mr-3"
                                    style={{
                                        backgroundColor: `hsl(${index * 60}, 70%, 50%)`
                                    }}
                                ></div>
                                <span className="text-sm font-medium text-gray-700">{project.name}</span>
                            </div>
                            <div className="flex items-center space-x-4">
                                <span className="text-sm text-gray-500">{project.count} tasks</span>
                                <span className="text-sm font-medium text-gray-900">{project.percentage}%</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Reports;