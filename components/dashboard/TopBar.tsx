'use client';

import { Bell, Search, Menu, Zap, Brain, Share2, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator 
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect } from 'react';

interface TopBarProps {
  onMenuClick: () => void;
  onAIClick: () => void;
  onExportClick: () => void;
  onToggleSidebar:() =>void;
  onShowSettings:()=>void;
}

export default function TopBar({ onMenuClick, onAIClick, onExportClick }: TopBarProps) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onMenuClick}
          className="md:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        <div className="flex items-center space-x-2">
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-900 hidden sm:block">Flowgenix</span>
        </div>
      </div>

      <div className="flex-1 max-w-lg mx-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Search tasks, projects, or teammates..."
            className="pl-10 bg-slate-50 border-slate-200 focus:bg-white"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Button 
          variant="outline" 
          size="sm"
          onClick={onAIClick}
          className="hidden sm:flex items-center space-x-2 border-purple-200 text-purple-700 hover:bg-purple-50"
        >
          <Brain className="h-4 w-4" />
          <span>AI Assistant</span>
          <Badge variant="secondary" className="bg-purple-100 text-purple-800 text-xs">New</Badge>
        </Button>
        
        <Button 
          variant="outline" 
          size="sm"
          onClick={onExportClick}
          className="hidden sm:flex items-center space-x-2"
        >
          <Share2 className="h-4 w-4" />
          <span>Export</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setDarkMode(!darkMode)}
          className="p-2"
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="relative p-2">
              <Bell className="h-4 w-4" />
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
              >
                3
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="p-3 border-b">
              <h3 className="font-semibold">Notifications</h3>
            </div>
            <DropdownMenuItem className="p-4">
              <div>
                <p className="font-medium">Assignment Due Soon</p>
                <p className="text-sm text-slate-600">CS 101 Project due in 2 hours</p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="p-4">
              <div>
                <p className="font-medium">Team Update</p>
                <p className="text-sm text-slate-600">Sarah completed UI mockups</p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="p-4">
              <div>
                <p className="font-medium">New Message</p>
                <p className="text-sm text-slate-600">Professor Johnson left feedback</p>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop" />
                <AvatarFallback>SC</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <div className="p-3 border-b">
              <p className="font-medium">Sarah Chen</p>
              <p className="text-sm text-slate-600">sarah.chen@university.edu</p>
            </div>
            <DropdownMenuItem>Profile Settings</DropdownMenuItem>
            <DropdownMenuItem>Preferences</DropdownMenuItem>
            <DropdownMenuItem>Help & Support</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sign Out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}