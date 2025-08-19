'use client';

import { useState } from 'react';
import { Plus, MoreHorizontal, Clock, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  assignee?: {
    name: string;
    avatar: string;
    initials: string;
  };
  labels: string[];
  subtasks?: number;
  completedSubtasks?: number;
}

interface Column {
  id: string;
  title: string;
  tasks: Task[];
  color: string;
}

interface KanbanBoardProps {
  onTaskClick: (task: Task) => void;
}

const initialColumns: Column[] = [
  {
    id: 'todo',
    title: 'To Do',
    color: 'bg-slate-100 text-slate-800',
    tasks: [
      {
        id: '1',
        title: 'CS 101 Final Project Setup',
        description: 'Initialize project repository and set up development environment',
        priority: 'high',
        dueDate: '2025-01-15',
        assignee: {
          name: 'Sarah Chen',
          avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          initials: 'SC'
        },
        labels: ['Computer Science', 'Programming'],
        subtasks: 8,
        completedSubtasks: 0
      },
      {
        id: '2',
        title: 'Marketing Research Paper',
        description: 'Research current market trends for business class assignment',
        priority: 'medium',
        dueDate: '2025-01-20',
        labels: ['Business', 'Research'],
        subtasks: 5,
        completedSubtasks: 1
      }
    ]
  },
  {
    id: 'inprogress',
    title: 'In Progress',
    color: 'bg-blue-100 text-blue-800',
    tasks: [
      {
        id: '3',
        title: 'Thesis Proposal Draft',
        description: 'Write first draft of thesis proposal for committee review',
        priority: 'high',
        dueDate: '2025-01-18',
        assignee: {
          name: 'Marcus Rodriguez',
          avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          initials: 'MR'
        },
        labels: ['Thesis', 'Writing'],
        subtasks: 12,
        completedSubtasks: 7
      }
    ]
  },
  {
    id: 'review',
    title: 'Under Review',
    color: 'bg-amber-100 text-amber-800',
    tasks: [
      {
        id: '4',
        title: 'Group Presentation Slides',
        description: 'Finalize presentation slides for next week\'s group project',
        priority: 'medium',
        dueDate: '2025-01-16',
        assignee: {
          name: 'Emily Johnson',
          avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          initials: 'EJ'
        },
        labels: ['Presentation', 'Group Work'],
        subtasks: 6,
        completedSubtasks: 5
      }
    ]
  },
  {
    id: 'completed',
    title: 'Completed',
    color: 'bg-green-100 text-green-800',
    tasks: [
      {
        id: '5',
        title: 'Math 201 Problem Set',
        description: 'Complete all calculus problems for week 2 assignment',
        priority: 'low',
        dueDate: '2025-01-12',
        labels: ['Mathematics'],
        subtasks: 10,
        completedSubtasks: 10
      }
    ]
  }
];

const priorityColors = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-amber-100 text-amber-800',
  high: 'bg-red-100 text-red-800'
};

export default function KanbanBoard({ onTaskClick }: KanbanBoardProps) {
  const [columns, setColumns] = useState(initialColumns);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const isDueToday = (dateString: string) => {
    const today = new Date();
    const dueDate = new Date(dateString);
    return today.toDateString() === dueDate.toDateString();
  };

  const isOverdue = (dateString: string) => {
    const today = new Date();
    const dueDate = new Date(dateString);
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today;
  };

  return (
    <div className="flex h-full overflow-x-auto p-6 space-x-6">
      {columns.map((column) => (
        <div key={column.id} className="flex-shrink-0 w-80">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-slate-900">{column.title}</h3>
              <Badge variant="secondary" className={column.color}>
                {column.tasks.length}
              </Badge>
            </div>
            <Button variant="ghost" size="sm">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-3">
            {column.tasks.map((task) => (
              <Card 
                key={task.id} 
                className="cursor-pointer hover:shadow-md transition-shadow duration-200 border-slate-200"
                onClick={() => onTaskClick(task)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-medium text-slate-900 line-clamp-2 flex-1">
                      {task.title}
                    </h4>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 flex-shrink-0 ml-2">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>Edit Task</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                    {task.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {task.labels.map((label, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {label}
                      </Badge>
                    ))}
                  </div>

                  {task.subtasks && (
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-xs text-slate-600 mb-1">
                        <span>Subtasks</span>
                        <span>{task.completedSubtasks}/{task.subtasks}</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-1.5">
                        <div 
                          className="bg-indigo-600 h-1.5 rounded-full transition-all duration-300"
                          style={{ 
                            width: `${((task.completedSubtasks || 0) / task.subtasks) * 100}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${priorityColors[task.priority]}`}
                      >
                        {task.priority}
                      </Badge>
                      
                      <div className={`flex items-center space-x-1 text-xs ${
                        isOverdue(task.dueDate) 
                          ? 'text-red-600' 
                          : isDueToday(task.dueDate) 
                            ? 'text-amber-600' 
                            : 'text-slate-600'
                      }`}>
                        <Clock className="h-3 w-3" />
                        <span>{formatDate(task.dueDate)}</span>
                      </div>
                    </div>

                    {task.assignee && (
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={task.assignee.avatar} />
                        <AvatarFallback className="text-xs">
                          {task.assignee.initials}
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}

            <Button 
              variant="outline" 
              className="w-full h-12 border-dashed border-2 border-slate-300 hover:border-indigo-400 hover:bg-indigo-50 text-slate-600"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Task
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}