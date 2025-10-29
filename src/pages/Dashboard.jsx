// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { supabase } from '../App';
import StatCard from '../components/StatCard';
import TaskList from '../components/TaskList';
import ProductivityChart from '../components/ProductivityChart';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalTasks: 0,
        completedTasks: 0,
        inProgressTasks: 0,
        productivityScore: 0,
    });
    const [recentTasks, setRecentTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            // Fetch tasks
            const { data: tasks, error } = await supabase
                .from('tasks')
                .select('*')
                .order('created_at', { ascending: false })
                .limit(5);

            if (error) throw error;

            // Calculate stats
            const totalTasks = tasks?.length || 0;
            const completedTasks = tasks?.filter(task => task.status === 'completed').length || 0;
            const inProgressTasks = tasks?.filter(task => task.status === 'in_progress').length || 0;
            const productivityScore = totalTasks > 0
                ? Math.round((completedTasks / totalTasks) * 100)
                : 0;

            setStats({
                totalTasks,
                completedTasks,
                inProgressTasks,
                productivityScore,
            });

            setRecentTasks(tasks || []);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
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
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600">Overview of your productivity</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    title="Total Tasks"
                    value={stats.totalTasks}
                    icon="📝"
                    color="blue"
                />
                <StatCard
                    title="Completed"
                    value={stats.completedTasks}
                    icon="✅"
                    color="green"
                />
                <StatCard
                    title="In Progress"
                    value={stats.inProgressTasks}
                    icon="🔄"
                    color="yellow"
                />
                <StatCard
                    title="Productivity"
                    value={`${stats.productivityScore}%`}
                    icon="📈"
                    color="indigo"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Tasks */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Tasks</h2>
                    <TaskList tasks={recentTasks} showActions={false} />
                </div>

                {/* Productivity Chart */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Productivity Trend</h2>
                    <ProductivityChart />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;