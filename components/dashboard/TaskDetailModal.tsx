'use client';

import { useState } from 'react';
import { 
  X, 
  Calendar, 
  User, 
  Flag, 
  Tag, 
  MessageSquare, 
  Paperclip, 
  CheckCircle2, 
  Circle,
  Plus
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface TaskDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: any;
}

const mockSubtasks = [
  { id: 1, title: 'Set up project repository', completed: true },
  { id: 2, title: 'Design system architecture', completed: true },
  { id: 3, title: 'Implement user authentication', completed: false },
  { id: 4, title: 'Create database schema', completed: false },
  { id: 5, title: 'Build user interface', completed: false },
  { id: 6, title: 'Write unit tests', completed: false },
  { id: 7, title: 'Deploy to staging', completed: false },
  { id: 8, title: 'Final testing and review', completed: false }
];

const mockComments = [
  {
    id: 1,
    author: 'Sarah Chen',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    content: 'I\'ve started working on the authentication system. Should have the initial implementation ready by tomorrow.',
    timestamp: '2 hours ago'
  },
  {
    id: 2,
    author: 'Marcus Rodriguez',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    content: 'Great progress! I\'ll review the architecture docs and provide feedback.',
    timestamp: '1 hour ago'
  }
];

export default function TaskDetailModal({ isOpen, onClose, task }: TaskDetailModalProps) {
  const [subtasks, setSubtasks] = useState(mockSubtasks);
  const [newComment, setNewComment] = useState('');

  const toggleSubtask = (id: number) => {
    setSubtasks(prev => prev.map(subtask => 
      subtask.id === id ? { ...subtask, completed: !subtask.completed } : subtask
    ));
  };

  const completedSubtasks = subtasks.filter(s => s.completed).length;
  const progress = (completedSubtasks / subtasks.length) * 100;

  if (!task) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="pb-4 border-b border-slate-200">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-xl font-semibold mb-2">
                {task.title || 'Task Details'}
              </DialogTitle>
              <div className="flex items-center space-x-3">
                <Badge 
                  variant="outline" 
                  className={`${
                    task.priority === 'high' ? 'bg-red-100 text-red-800' :
                    task.priority === 'medium' ? 'bg-amber-100 text-amber-800' :
                    'bg-green-100 text-green-800'
                  }`}
                >
                  <Flag className="h-3 w-3 mr-1" />
                  {task.priority} priority
                </Badge>
                <Badge variant="outline">
                  <Calendar className="h-3 w-3 mr-1" />
                  Due {task.dueDate}
                </Badge>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 py-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2 flex items-center">
                <MessageSquare className="h-4 w-4 mr-2" />
                Description
              </h3>
              <Textarea 
                defaultValue={task.description || 'No description provided'}
                className="min-h-24"
                placeholder="Add a description..."
              />
            </div>

            {/* Subtasks */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-slate-900 flex items-center">
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Subtasks ({completedSubtasks}/{subtasks.length})
                </h3>
                <Button variant="outline" size="sm">
                  <Plus className="h-4 w-4 mr-1" />
                  Add Subtask
                </Button>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm text-slate-600 mb-1">
                  <span>Progress</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-2">
                {subtasks.map((subtask) => (
                  <div 
                    key={subtask.id}
                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer"
                    onClick={() => toggleSubtask(subtask.id)}
                  >
                    {subtask.completed ? (
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                    ) : (
                      <Circle className="h-4 w-4 text-slate-400" />
                    )}
                    <span className={`flex-1 text-sm ${
                      subtask.completed ? 'line-through text-slate-500' : 'text-slate-900'
                    }`}>
                      {subtask.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Comments */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center">
                <MessageSquare className="h-4 w-4 mr-2" />
                Comments ({mockComments.length})
              </h3>
              
              <div className="space-y-4 mb-4">
                {mockComments.map((comment) => (
                  <div key={comment.id} className="flex space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={comment.avatar} />
                      <AvatarFallback>{comment.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="bg-slate-50 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-slate-900">{comment.author}</span>
                          <span className="text-xs text-slate-500">{comment.timestamp}</span>
                        </div>
                        <p className="text-sm text-slate-700">{comment.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop" />
                  <AvatarFallback>SC</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Textarea 
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="min-h-20"
                  />
                  <div className="flex justify-end mt-2">
                    <Button size="sm" disabled={!newComment.trim()}>
                      Comment
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Assignee */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2 flex items-center">
                <User className="h-4 w-4 mr-2" />
                Assignee
              </h3>
              {task.assignee ? (
                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={task.assignee.avatar} />
                    <AvatarFallback>{task.assignee.initials}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-slate-900">{task.assignee.name}</span>
                </div>
              ) : (
                <Button variant="outline" size="sm" className="w-full">
                  <Plus className="h-4 w-4 mr-1" />
                  Assign
                </Button>
              )}
            </div>

            {/* Due Date */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2 flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                Due Date
              </h3>
              <Input 
                type="date" 
                defaultValue={task.dueDate}
                className="w-full"
              />
            </div>

            {/* Priority */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2 flex items-center">
                <Flag className="h-4 w-4 mr-2" />
                Priority
              </h3>
              <Select defaultValue={task.priority}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low Priority</SelectItem>
                  <SelectItem value="medium">Medium Priority</SelectItem>
                  <SelectItem value="high">High Priority</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Labels */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2 flex items-center">
                <Tag className="h-4 w-4 mr-2" />
                Labels
              </h3>
              <div className="flex flex-wrap gap-1 mb-2">
                {task.labels?.map((label: string, index: number) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {label}
                  </Badge>
                ))}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Plus className="h-4 w-4 mr-1" />
                Add Label
              </Button>
            </div>

            {/* Attachments */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2 flex items-center">
                <Paperclip className="h-4 w-4 mr-2" />
                Attachments
              </h3>
              <Button variant="outline" size="sm" className="w-full">
                <Plus className="h-4 w-4 mr-1" />
                Add Attachment
              </Button>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}