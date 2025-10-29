// src/components/Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
    const location = useLocation();

    const navigation = [
        { name: 'Dashboard', href: '/', icon: '📊' },
        { name: 'Tasks', href: '/tasks', icon: '✅' },
        { name: 'Projects', href: '/projects', icon: '📁' },
        { name: 'Reports', href: '/reports', icon: '📈' },
        { name: 'Settings', href: '/settings', icon: '⚙️' },
    ];

    return (
        <>
            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 flex z-40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                >
                    <div className="fixed inset-0 bg-gray-600 bg-opacity-75" aria-hidden="true"></div>
                </div>
            )}

            {/* Sidebar */}
            <div className={`
        fixed inset-y-0 left-0 flex flex-col w-64 bg-white border-r border-gray-200 transform transition duration-300 ease-in-out z-40
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static md:inset-0
      `}>
                <div className="flex items-center justify-center h-16 px-4 bg-white border-b border-gray-200">
                    <h1 className="text-xl font-bold text-indigo-600">ProdTrack</h1>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            to={item.href}
                            className={`
                flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                ${location.pathname === item.href
                                    ? 'bg-indigo-50 text-indigo-700'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }
              `}
                            onClick={() => setSidebarOpen(false)}
                        >
                            <span className="mr-3 text-lg">{item.icon}</span>
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="flex-shrink-0 p-4 border-t border-gray-200">
                    <div className="flex items-center">
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-700">Productivity Tracker</p>
                            <p className="text-xs font-medium text-gray-500">Stay focused & productive</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Sidebar;