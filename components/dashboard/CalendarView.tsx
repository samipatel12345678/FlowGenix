'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

interface CalendarTask {
  id: string;
  title: string;
  type: 'assignment' | 'exam' | 'project' | 'meeting';
  time?: string;
  priority: 'low' | 'medium' | 'high';
}

interface CalendarViewProps {
  onTaskClick: (task: any) => void;
  currentDate:Date;
  setCurrentDate:(date:Date)=>void;
}

const mockTasks: { [key: string]: CalendarTask[] } = {
  '2025-01-15': [
    { id: '1', title: 'CS 101 Final Project Due', type: 'assignment', time: '11:59 PM', priority: 'high' },
    { id: '2', title: 'Team Meeting', type: 'meeting', time: '2:00 PM', priority: 'medium' }
  ],
  '2025-01-16': [
    { id: '3', title: 'Group Presentation', type: 'project', time: '10:00 AM', priority: 'high' }
  ],
  '2025-01-18': [
    { id: '4', title: 'Thesis Proposal Due', type: 'assignment', time: '5:00 PM', priority: 'high' }
  ],
  '2025-01-20': [
    { id: '5', title: 'Marketing Research Paper Due', type: 'assignment', time: '11:59 PM', priority: 'medium' }
  ],
  '2025-01-22': [
    { id: '6', title: 'Midterm Exam - Statistics', type: 'exam', time: '9:00 AM', priority: 'high' }
  ]
};

const typeColors = {
  assignment: 'bg-blue-100 text-blue-800',
  exam: 'bg-red-100 text-red-800',
  project: 'bg-purple-100 text-purple-800',
  meeting: 'bg-green-100 text-green-800'
};

const priorityIndicators = {
  low: 'border-l-4 border-green-500',
  medium: 'border-l-4 border-amber-500',
  high: 'border-l-4 border-red-500'
};

export default function CalendarView({ onTaskClick }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 0, 1)); // January 2025

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const formatDateKey = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const isToday = (year: number, month: number, day: number) => {
    const today = new Date();
    return today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div key={`empty-${i}`} className="min-h-32 p-2 border border-slate-100"></div>
      );
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = formatDateKey(currentDate.getFullYear(), currentDate.getMonth(), day);
      const tasksForDay = mockTasks[dateKey] || [];
      const today = isToday(currentDate.getFullYear(), currentDate.getMonth(), day);

      days.push(
        <div 
          key={day} 
          className={`min-h-32 p-2 border border-slate-100 ${today ? 'bg-indigo-50 border-indigo-200' : 'hover:bg-slate-50'}`}
        >
          <div className={`text-sm font-medium mb-2 ${today ? 'text-indigo-700' : 'text-slate-900'}`}>
            {day}
            {today && <Badge variant="default" className="ml-1 text-xs bg-indigo-600">Today</Badge>}
          </div>
          
          <div className="space-y-1">
            {tasksForDay.slice(0, 3).map((task) => (
              <div
                key={task.id}
                onClick={() => onTaskClick(task)}
                className={`p-1 rounded text-xs cursor-pointer hover:shadow-sm transition-shadow ${priorityIndicators[task.priority]} bg-white border border-slate-200`}
              >
                <div className="flex items-center justify-between">
                  <span className="truncate flex-1 font-medium">{task.title}</span>
                  <Badge variant="outline" className={`text-xs ml-1 ${typeColors[task.type]}`}>
                    {task.type}
                  </Badge>
                </div>
                {task.time && (
                  <div className="flex items-center mt-1 text-slate-600">
                    <Clock className="h-3 w-3 mr-1" />
                    <span>{task.time}</span>
                  </div>
                )}
              </div>
            ))}
            
            {tasksForDay.length > 3 && (
              <div className="text-xs text-slate-500 font-medium">
                +{tasksForDay.length - 3} more
              </div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <div className="flex h-full">
      {/* Main Calendar */}
      <div className="flex-1 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-slate-900">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <div className="flex items-center space-x-1">
              <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigateMonth('next')}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            <Plus className="h-4 w-4 mr-2" />
            Add Event
          </Button>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-7 bg-slate-50 border-b border-slate-200">
            {daysOfWeek.map((day) => (
              <div key={day} className="p-3 text-center text-sm font-medium text-slate-700 border-r border-slate-200 last:border-r-0">
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7">
            {renderCalendarDays()}
          </div>
        </div>
      </div>

      {/* Upcoming Events Sidebar */}
      <div className="w-80 border-l border-slate-200 bg-white p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Upcoming Deadlines</h3>
        
        <div className="space-y-3">
          {Object.entries(mockTasks)
            .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
            .slice(0, 5)
            .map(([date, tasks]) => (
              <div key={date}>
                <div className="text-sm font-medium text-slate-600 mb-2">
                  {new Date(date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </div>
                <div className="space-y-2">
                  {tasks.map((task) => (
                    <Card 
                      key={task.id} 
                      className={`cursor-pointer hover:shadow-sm transition-shadow ${priorityIndicators[task.priority]}`}
                      onClick={() => onTaskClick(task)}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm font-medium text-slate-900 truncate">
                            {task.title}
                          </h4>
                          <Badge variant="outline" className={`text-xs ${typeColors[task.type]}`}>
                            {task.type}
                          </Badge>
                        </div>
                        {task.time && (
                          <div className="flex items-center text-xs text-slate-600">
                            <Clock className="h-3 w-3 mr-1" />
                            <span>{task.time}</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}