// src/components/TimeDistributionChart.jsx
import React from 'react';

const TimeDistributionChart = ({ distribution }) => {
    const total = distribution.reduce((sum, item) => sum + item.count, 0);

    if (total === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-48 text-gray-500">
                <div className="text-4xl mb-2">📊</div>
                <p>No data available</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* Pie Chart Visualization */}
            <div className="flex items-center justify-center">
                <div className="relative w-48 h-48">
                    <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                        {distribution.reduce((acc, item, index) => {
                            const percentage = (item.count / total) * 100;
                            const previousPercentage = acc.reduce((sum, i) => sum + i.percentage, 0);

                            acc.push({
                                ...item,
                                percentage,
                                start: previousPercentage,
                                end: previousPercentage + percentage
                            });

                            return acc;
                        }, []).map((item, index) => (
                            <circle
                                key={index}
                                cx="50"
                                cy="50"
                                r="40"
                                fill="transparent"
                                stroke={`hsl(${index * 60}, 70%, 50%)`}
                                strokeWidth="20"
                                strokeDasharray={`${item.percentage} ${100 - item.percentage}`}
                                strokeDashoffset={-item.start}
                                className="transition-all duration-500"
                            />
                        ))}
                    </svg>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-gray-900">{total}</div>
                            <div className="text-sm text-gray-500">Total Tasks</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="space-y-2">
                {distribution.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                        <div className="flex items-center">
                            <div
                                className="w-3 h-3 rounded-full mr-2"
                                style={{
                                    backgroundColor: `hsl(${index * 60}, 70%, 50%)`
                                }}
                            ></div>
                            <span className="text-gray-700">{item.name}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-gray-500">{item.count}</span>
                            <span className="text-gray-900 font-medium">{item.percentage}%</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TimeDistributionChart;