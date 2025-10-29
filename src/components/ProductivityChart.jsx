// src/components/ProductivityChart.jsx
import React from 'react';

const ProductivityChart = ({ tasks, timeRange }) => {
    // Generate sample data for the chart
    const generateChartData = () => {
        const days = timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 90;
        const data = [];

        for (let i = days - 1; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);

            const dateStr = date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
            });

            // Simulate productivity data (in a real app, this would come from your data)
            const completed = Math.floor(Math.random() * 10);
            const total = completed + Math.floor(Math.random() * 5);
            const productivity = total > 0 ? Math.round((completed / total) * 100) : 0;

            data.push({
                date: dateStr,
                productivity,
                completed,
                total
            });
        }

        return data;
    };

    const chartData = generateChartData();
    const maxProductivity = Math.max(...chartData.map(d => d.productivity));

    return (
        <div className="space-y-4">
            <div className="flex items-end justify-between h-48">
                {chartData.map((day, index) => (
                    <div key={index} className="flex flex-col items-center flex-1">
                        <div className="flex flex-col items-center justify-end h-40 flex-1 w-full max-w-12">
                            <div
                                className="bg-indigo-500 rounded-t w-8 transition-all duration-300 hover:bg-indigo-600"
                                style={{
                                    height: `${(day.productivity / (maxProductivity || 100)) * 100}%`,
                                    minHeight: day.productivity > 0 ? '4px' : '0px'
                                }}
                                title={`${day.productivity}% - ${day.completed}/${day.total} tasks`}
                            ></div>
                        </div>
                        <div className="text-xs text-gray-500 mt-2 text-center">
                            {day.date.split(' ')[1]}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                            {day.date.split(' ')[0]}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-between text-sm text-gray-600">
                <span>Start</span>
                <span>End</span>
            </div>
        </div>
    );
};

export default ProductivityChart;