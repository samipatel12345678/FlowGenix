'use client';

import { useState } from 'react';
import { Share2, Download, Mail, Link, Copy, FileText, Calendar, CheckCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ExportShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ExportShareModal({ isOpen, onClose }: ExportShareModalProps) {
  const [shareLink, setShareLink] = useState('https://flowgenix.app/share/abc123def456');
  const [emailList, setEmailList] = useState('');
  const [message, setMessage] = useState('');
  const [linkCopied, setLinkCopied] = useState(false);
  const [exportOptions, setExportOptions] = useState({
    includeCompleted: true,
    includeComments: false,
    includeAttachments: true,
    dateRange: 'all'
  });

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link');
    }
  };

  const handleExport = (format: 'pdf' | 'csv' | 'json') => {
    console.log('Exporting as:', format, 'with options:', exportOptions);
    // Here you would implement the actual export functionality
  };

  const handleEmailShare = () => {
    console.log('Sharing via email:', { emailList, message });
    // Here you would implement the email sharing functionality
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader className="pb-4 border-b border-slate-200">
          <DialogTitle className="flex items-center space-x-2 text-xl">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Share2 className="h-5 w-5 text-blue-600" />
            </div>
            <span>Export & Share</span>
          </DialogTitle>
          <p className="text-slate-600">
            Share your progress or export your tasks for external use
          </p>
        </DialogHeader>

        <Tabs defaultValue="share" className="py-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="share" className="flex items-center space-x-2">
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </TabsTrigger>
            <TabsTrigger value="export" className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="share" className="space-y-6 mt-6">
            {/* Share Link */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Link className="h-4 w-4 text-slate-600" />
                  <h3 className="font-medium text-slate-900">Share Link</h3>
                </div>
                <p className="text-sm text-slate-600 mb-4">
                  Anyone with this link can view your project dashboard
                </p>
                
                <div className="flex space-x-2">
                  <Input 
                    value={shareLink} 
                    readOnly 
                    className="flex-1 bg-slate-50"
                  />
                  <Button 
                    variant="outline" 
                    onClick={copyLink}
                    className={linkCopied ? 'bg-green-50 border-green-200 text-green-700' : ''}
                  >
                    {linkCopied ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 mr-2" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
                
                <div className="mt-3 flex items-center space-x-4 text-sm text-slate-600">
                  <Badge variant="outline" className="bg-green-50 text-green-700">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Read-only access
                  </Badge>
                  <span>• Expires in 7 days</span>
                </div>
              </CardContent>
            </Card>

            {/* Email Invitation */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Mail className="h-4 w-4 text-slate-600" />
                  <h3 className="font-medium text-slate-900">Email Invitation</h3>
                </div>
                <p className="text-sm text-slate-600 mb-4">
                  Send direct invitations to teammates or professors
                </p>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-1">
                      Email Addresses
                    </label>
                    <Textarea
                      placeholder="Enter email addresses separated by commas or new lines"
                      value={emailList}
                      onChange={(e) => setEmailList(e.target.value)}
                      className="min-h-20"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-1">
                      Personal Message (Optional)
                    </label>
                    <Textarea
                      placeholder="Add a personal message to your invitation..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="min-h-16"
                    />
                  </div>
                  
                  <Button 
                    onClick={handleEmailShare}
                    disabled={!emailList.trim()}
                    className="w-full bg-indigo-600 hover:bg-indigo-700"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Send Invitations
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="export" className="space-y-6 mt-6">
            {/* Export Options */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-medium text-slate-900 mb-4">Export Options</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Date Range
                    </label>
                    <Select 
                      value={exportOptions.dateRange} 
                      onValueChange={(value) => setExportOptions(prev => ({...prev, dateRange: value}))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All tasks</SelectItem>
                        <SelectItem value="week">This week</SelectItem>
                        <SelectItem value="month">This month</SelectItem>
                        <SelectItem value="semester">This semester</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-slate-900">
                      Include in Export
                    </label>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="completed"
                          checked={exportOptions.includeCompleted}
                          onCheckedChange={(checked) => setExportOptions(prev => ({...prev, includeCompleted: !!checked}))}
                        />
                        <label htmlFor="completed" className="text-sm text-slate-700">
                          Completed tasks
                        </label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="comments"
                          checked={exportOptions.includeComments}
                          onCheckedChange={(checked) => setExportOptions(prev => ({...prev, includeComments: !!checked}))}
                        />
                        <label htmlFor="comments" className="text-sm text-slate-700">
                          Comments and notes
                        </label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="attachments"
                          checked={exportOptions.includeAttachments}
                          onCheckedChange={(checked) => setExportOptions(prev => ({...prev, includeAttachments: !!checked}))}
                        />
                        <label htmlFor="attachments" className="text-sm text-slate-700">
                          Attachment links
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Export Formats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card className="cursor-pointer hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-4 text-center">
                  <FileText className="h-8 w-8 text-red-600 mx-auto mb-3" />
                  <h3 className="font-medium text-slate-900 mb-2">PDF Report</h3>
                  <p className="text-xs text-slate-600 mb-4">
                    Formatted report with charts and progress summary
                  </p>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleExport('pdf')}
                    className="w-full"
                  >
                    <Download className="h-3 w-3 mr-1" />
                    Export PDF
                  </Button>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-4 text-center">
                  <FileText className="h-8 w-8 text-green-600 mx-auto mb-3" />
                  <h3 className="font-medium text-slate-900 mb-2">CSV Data</h3>
                  <p className="text-xs text-slate-600 mb-4">
                    Spreadsheet format for data analysis
                  </p>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleExport('csv')}
                    className="w-full"
                  >
                    <Download className="h-3 w-3 mr-1" />
                    Export CSV
                  </Button>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-4 text-center">
                  <FileText className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="font-medium text-slate-900 mb-2">JSON Data</h3>
                  <p className="text-xs text-slate-600 mb-4">
                    Machine-readable format for integration
                  </p>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleExport('json')}
                    className="w-full"
                  >
                    <Download className="h-3 w-3 mr-1" />
                    Export JSON
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}