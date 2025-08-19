'use client';

import { useState } from 'react';
import { Brain, Sparkles, CheckCircle2, Plus, X, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

interface AISubtaskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const mockGeneratedSubtasks = [
  {
    id: 1,
    title: 'Research existing solutions and competitors',
    description: 'Analyze 3-5 similar applications to understand best practices and identify unique opportunities',
    estimatedTime: '4-6 hours',
    priority: 'high'
  },
  {
    id: 2,
    title: 'Define project requirements and scope',
    description: 'Create detailed functional and non-functional requirements document',
    estimatedTime: '2-3 hours',
    priority: 'high'
  },
  {
    id: 3,
    title: 'Design system architecture',
    description: 'Create high-level system design including database schema, API endpoints, and component structure',
    estimatedTime: '6-8 hours',
    priority: 'high'
  },
  {
    id: 4,
    title: 'Set up development environment',
    description: 'Initialize project repository, configure build tools, and set up testing framework',
    estimatedTime: '2-3 hours',
    priority: 'medium'
  },
  {
    id: 5,
    title: 'Implement user authentication system',
    description: 'Build secure login/registration with password hashing and session management',
    estimatedTime: '8-10 hours',
    priority: 'high'
  },
  {
    id: 6,
    title: 'Create database models and schema',
    description: 'Design and implement database tables with proper relationships and constraints',
    estimatedTime: '4-6 hours',
    priority: 'medium'
  }
];

export default function AISubtaskModal({ isOpen, onClose }: AISubtaskModalProps) {
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSubtasks, setGeneratedSubtasks] = useState<any[]>([]);
  const [selectedSubtasks, setSelectedSubtasks] = useState<number[]>([]);

  const handleGenerate = async () => {
    if (!taskTitle.trim()) return;
    
    setIsGenerating(true);
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    setGeneratedSubtasks(mockGeneratedSubtasks);
    setSelectedSubtasks(mockGeneratedSubtasks.map(task => task.id));
    setIsGenerating(false);
  };

  const toggleSubtaskSelection = (id: number) => {
    setSelectedSubtasks(prev => 
      prev.includes(id) 
        ? prev.filter(taskId => taskId !== id)
        : [...prev, id]
    );
  };

  const handleCreateTasks = () => {
    const selectedTasks = generatedSubtasks.filter(task => 
      selectedSubtasks.includes(task.id)
    );
    console.log('Creating tasks:', selectedTasks);
    onClose();
    // Here you would integrate with your task management system
  };

  const priorityColors = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-amber-100 text-amber-800',
    high: 'bg-red-100 text-red-800'
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="pb-4 border-b border-slate-200">
          <DialogTitle className="flex items-center space-x-2 text-xl">
            <div className="bg-purple-100 p-2 rounded-lg">
              <Brain className="h-5 w-5 text-purple-600" />
            </div>
            <span>AI Subtask Generator</span>
            <Badge variant="secondary" className="bg-purple-100 text-purple-800">
              <Sparkles className="h-3 w-3 mr-1" />
              Beta
            </Badge>
          </DialogTitle>
          <p className="text-slate-600">
            Break down complex assignments into manageable subtasks with AI assistance
          </p>
        </DialogHeader>

        <div className="py-6 space-y-6">
          {/* Input Section */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">
                Task or Assignment Title
              </label>
              <Input
                placeholder="e.g., CS 101 Final Project - Student Management System"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                className="text-base"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">
                Additional Context (Optional)
              </label>
              <Textarea
                placeholder="Provide any additional details about the project requirements, technologies to use, constraints, etc."
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                className="min-h-24"
              />
            </div>

            <Button 
              onClick={handleGenerate}
              disabled={!taskTitle.trim() || isGenerating}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Generating Subtasks...
                </>
              ) : (
                <>
                  <Brain className="h-4 w-4 mr-2" />
                  Generate Subtasks
                </>
              )}
            </Button>
          </div>

          {/* Generated Subtasks */}
          {generatedSubtasks.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">
                  Generated Subtasks ({selectedSubtasks.length} selected)
                </h3>
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedSubtasks(generatedSubtasks.map(t => t.id))}
                  >
                    Select All
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedSubtasks([])}
                  >
                    Deselect All
                  </Button>
                </div>
              </div>

              <div className="grid gap-3">
                {generatedSubtasks.map((subtask) => (
                  <Card 
                    key={subtask.id}
                    className={`cursor-pointer transition-all duration-200 ${
                      selectedSubtasks.includes(subtask.id)
                        ? 'border-purple-200 bg-purple-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                    onClick={() => toggleSubtaskSelection(subtask.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0 mt-1">
                          {selectedSubtasks.includes(subtask.id) ? (
                            <CheckCircle2 className="h-5 w-5 text-purple-600" />
                          ) : (
                            <div className="h-5 w-5 border-2 border-slate-300 rounded-full" />
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-slate-900">{subtask.title}</h4>
                            <div className="flex items-center space-x-2">
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${priorityColors[subtask.priority as keyof typeof priorityColors]}`}

                              >
                                {subtask.priority}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {subtask.estimatedTime}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-sm text-slate-600">{subtask.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <Sparkles className="h-5 w-5 text-indigo-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-indigo-900 mb-1">AI Recommendation</h4>
                    <p className="text-sm text-indigo-700">
                      Based on your project description, I recommend starting with the high-priority tasks first. 
                      The estimated total time for all subtasks is 26-36 hours. Consider breaking this down over 2-3 weeks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          {generatedSubtasks.length > 0 && (
            <Button 
              onClick={handleCreateTasks}
              disabled={selectedSubtasks.length === 0}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create {selectedSubtasks.length} Task{selectedSubtasks.length !== 1 ? 's' : ''}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}