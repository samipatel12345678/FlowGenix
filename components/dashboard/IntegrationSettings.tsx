'use client';

import { useState } from 'react';
import { Settings, Calendar, Mail, Bell, Smartphone, CheckCircle, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface IntegrationSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function IntegrationSettings({ isOpen, onClose }: IntegrationSettingsProps) {
  const [settings, setSettings] = useState({
    googleCalendar: true,
    emailNotifications: true,
    pushNotifications: false,
    weeklyReports: true,
    reminderTiming: '1day',
    emailFrequency: 'daily'
  });

  const handleSettingChange = (key: string, value: boolean | string) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const integrations = [
    {
      name: 'Google Calendar',
      description: 'Sync your tasks and deadlines with Google Calendar',
      icon: Calendar,
      status: 'connected',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      name: 'Gmail',
      description: 'Send task reminders and updates via email',
      icon: Mail,
      status: 'available',
      color: 'bg-red-100 text-red-700'
    },
    {
      name: 'Slack',
      description: 'Get notifications in your team\'s Slack workspace',
      icon: Bell,
      status: 'available',
      color: 'bg-purple-100 text-purple-700'
    },
    {
      name: 'Mobile App',
      description: 'Receive push notifications on your mobile device',
      icon: Smartphone,
      status: 'available',
      color: 'bg-green-100 text-green-700'
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="pb-4 border-b border-slate-200">
          <DialogTitle className="flex items-center space-x-2 text-xl">
            <div className="bg-slate-100 p-2 rounded-lg">
              <Settings className="h-5 w-5 text-slate-600" />
            </div>
            <span>Integration Settings</span>
          </DialogTitle>
          <p className="text-slate-600">
            Connect your favorite tools and customize your notification preferences
          </p>
        </DialogHeader>

        <Tabs defaultValue="integrations" className="py-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          <TabsContent value="integrations" className="space-y-6 mt-6">
            <div className="grid gap-4">
              {integrations.map((integration, index) => (
                <Card key={index} className="hover:shadow-sm transition-shadow duration-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-lg ${integration.color}`}>
                          <integration.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-medium text-slate-900">{integration.name}</h3>
                          <p className="text-sm text-slate-600">{integration.description}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        {integration.status === 'connected' ? (
                          <>
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Connected
                            </Badge>
                            <Button variant="outline" size="sm">
                              Disconnect
                            </Button>
                          </>
                        ) : (
                          <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                            Connect
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Google Calendar Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <span>Google Calendar Settings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-slate-900">Sync Tasks to Calendar</h4>
                    <p className="text-sm text-slate-600">Create calendar events for tasks with due dates</p>
                  </div>
                  <Switch 
                    checked={settings.googleCalendar}
                    onCheckedChange={(checked) => handleSettingChange('googleCalendar', checked)}
                  />
                </div>
                
                <div className="pl-4 border-l-2 border-slate-200 space-y-2">
                  <div className="text-sm text-slate-600">
                    <strong>Calendar:</strong> Flowgenix Tasks
                  </div>
                  <div className="text-sm text-slate-600">
                    <strong>Last Sync:</strong> 2 minutes ago
                  </div>
                  <Button variant="outline" size="sm">
                    Sync Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6 mt-6">
            {/* Email Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Mail className="h-5 w-5 text-red-600" />
                  <span>Email Notifications</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-slate-900">Email Reminders</h4>
                    <p className="text-sm text-slate-600">Get email reminders for upcoming deadlines</p>
                  </div>
                  <Switch 
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) => handleSettingChange('emailNotifications', checked)}
                  />
                </div>

                {settings.emailNotifications && (
                  <div className="pl-4 border-l-2 border-slate-200 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        Reminder Timing
                      </label>
                      <Select 
                        value={settings.reminderTiming}
                        onValueChange={(value) => handleSettingChange('reminderTiming', value)}
                      >
                        <SelectTrigger className="w-48">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1hour">1 hour before</SelectItem>
                          <SelectItem value="1day">1 day before</SelectItem>
                          <SelectItem value="3days">3 days before</SelectItem>
                          <SelectItem value="1week">1 week before</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        Email Frequency
                      </label>
                      <Select 
                        value={settings.emailFrequency}
                        onValueChange={(value) => handleSettingChange('emailFrequency', value)}
                      >
                        <SelectTrigger className="w-48">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="realtime">Real-time</SelectItem>
                          <SelectItem value="daily">Daily digest</SelectItem>
                          <SelectItem value="weekly">Weekly summary</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Push Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="h-5 w-5 text-purple-600" />
                  <span>Push Notifications</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-slate-900">Browser Notifications</h4>
                    <p className="text-sm text-slate-600">Get instant notifications in your browser</p>
                  </div>
                  <Switch 
                    checked={settings.pushNotifications}
                    onCheckedChange={(checked) => handleSettingChange('pushNotifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-slate-900">Weekly Progress Reports</h4>
                    <p className="text-sm text-slate-600">Receive weekly summaries of your progress</p>
                  </div>
                  <Switch 
                    checked={settings.weeklyReports}
                    onCheckedChange={(checked) => handleSettingChange('weeklyReports', checked)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Notification Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Notification Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-indigo-600 p-1 rounded">
                      <Bell className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900">Assignment Due Soon</h4>
                      <p className="text-sm text-slate-600">
                        CS 101 Final Project is due in 24 hours. You have 3 pending subtasks.
                      </p>
                      <div className="flex space-x-2 mt-2">
                        <Button size="sm" variant="outline">View Task</Button>
                        <Button size="sm" variant="outline">Snooze</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-between pt-4 border-t border-slate-200">
          <Button variant="outline">
            Reset to Defaults
          </Button>
          <div className="flex space-x-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button className="bg-indigo-600 hover:bg-indigo-700">
              Save Settings
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}