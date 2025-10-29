// src/components/Header.jsx
import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const Header = ({ setSidebarOpen }) => {
    const { user, signOut } = useAuth();

    return (
        <header className="bg-white shadow-sm z-10">
            <div className="flex items-center justify-between px-4 py-3 md:px-6">
                <div className="flex items-center">
                    <button
                        type="button"
                        className="text-gray-500 hover:text-gray-600 md:hidden"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <span className="sr-only">Open sidebar</span>
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <div className="ml-4 md:ml-0">
                        <h1 className="text-xl font-semibold text-gray-800">Productivity Tracker</h1>
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="hidden md:flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-medium">
                            {user?.email?.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm text-gray-700">{user?.email}</span>
                    </div>
                    <button
                        onClick={signOut}
                        className="text-sm text-gray-500 hover:text-gray-700"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;