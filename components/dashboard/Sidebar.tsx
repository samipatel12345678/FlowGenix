'use client';
type ViewType = 'boards' | 'calendar';


import { useState } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Bell, 
  Settings, 
  Plus, 
  BookOpen,
  FolderOpen,
  X,
  View
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  onOpenSettings: () => void;
}


const projects = [
  { name: 'CS 101 Final Project', color: 'bg-blue-500', tasks: 12 },
  { name: 'Marketing Research', color: 'bg-green-500', tasks: 8 },
  { name: 'Thesis Proposal', color: 'bg-purple-500', tasks: 15 },
  { name: 'Group Presentation', color: 'bg-amber-500', tasks: 5 },
];

const teams = [
  { name: 'Data Science Team', members: 4, color: 'bg-indigo-500' },
  { name: 'Marketing Group', members: 3, color: 'bg-pink-500' },
  { name: 'Study Buddies', members: 6, color: 'bg-emerald-500' },
];

export default function Sidebar({ isOpen, onClose, currentView, onViewChange, onOpenSettings }: SidebarProps) {
  const [activeSection, setActiveSection] = useState('main');

  const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard, id: 'boards', count: null },
  { name: 'Calendar', icon: Calendar, id: 'calendar', count: null },
    { name: 'Teams', icon: Users, id: 'teams', count: 3 },
    { name: 'Reminders', icon: Bell, id: 'reminders', count: 5 },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 z-50 h-full w-72 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out md:relative md:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Workspace</h2>
            <Button variant="ghost" size="sm" onClick={onClose} className="md:hidden">
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id as ViewType)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                  currentView === item.id
                    ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                    : "text-slate-700 hover:bg-slate-50"
                )}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </div>
                {item.count && (
                  <Badge variant="secondary" className="bg-slate-100 text-slate-700">
                    {item.count}
                  </Badge>
                )}
              </button>
            ))}
          </nav>

          {/* Projects Section */}
          <div className="p-4 border-t border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-900 flex items-center">
                <BookOpen className="h-4 w-4 mr-2" />
                Projects
              </h3>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            <div className="space-y-1">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 cursor-pointer group"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className={cn("w-3 h-3 rounded-full", project.color)} />
                    <span className="text-sm text-slate-700 truncate">{project.name}</span>
                  </div>
                  <Badge variant="outline" className="text-xs bg-white">
                    {project.tasks}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Teams Section */}
          <div className="p-4 border-t border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-900 flex items-center">
                <Users className="h-4 w-4 mr-2" />
                Teams
              </h3>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            <div className="space-y-1">
              {teams.map((team, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className={cn("w-3 h-3 rounded-full", team.color)} />
                    <span className="text-sm text-slate-700 truncate">{team.name}</span>
                  </div>
                  <Badge variant="outline" className="text-xs bg-white">
                    {team.members}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Settings */}
          <div className="p-4 border-t border-slate-200">
            <Button
              variant="ghost"
              onClick={onOpenSettings}
              className="w-full justify-start text-slate-700 hover:bg-slate-50"
            >
              <Settings className="h-4 w-4 mr-3" />
              Settings
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}