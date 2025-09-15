import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportSettings = () => {
  const [exportFormat, setExportFormat] = useState('json');
  const [dateRange, setDateRange] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [includeMetadata, setIncludeMetadata] = useState(true);
  const [includeAttachments, setIncludeAttachments] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const formatOptions = [
    { value: 'json', label: 'JSON', description: 'Machine-readable format for developers' },
    { value: 'csv', label: 'CSV', description: 'Spreadsheet format for data analysis' },
    { value: 'txt', label: 'Plain Text', description: 'Simple text format for reading' },
    { value: 'pdf', label: 'PDF', description: 'Formatted document for printing' },
    { value: 'html', label: 'HTML', description: 'Web page format with styling' }
  ];

  const dateRangeOptions = [
    { value: 'all', label: 'All Time', description: 'Export all conversations' },
    { value: 'last7days', label: 'Last 7 Days', description: 'Recent conversations only' },
    { value: 'last30days', label: 'Last 30 Days', description: 'Past month conversations' },
    { value: 'last90days', label: 'Last 90 Days', description: 'Past 3 months conversations' },
    { value: 'custom', label: 'Custom Range', description: 'Select specific date range' }
  ];

  const generateMockData = () => {
    return {
      exportInfo: {
        exportDate: new Date()?.toISOString(),
        format: exportFormat,
        dateRange: dateRange,
        totalConversations: 45,
        totalMessages: 234,
        includeMetadata: includeMetadata,
        includeAttachments: includeAttachments
      },
      conversations: [
        {
          id: 'conv_001',
          startDate: '2024-01-15T10:30:00Z',
          endDate: '2024-01-15T10:45:00Z',
          messageCount: 8,
          topic: 'Course Registration',
          messages: [
            {
              id: 'msg_001',
              timestamp: '2024-01-15T10:30:00Z',
              sender: 'user',
              content: 'How do I register for spring courses?',
              metadata: includeMetadata ? { userAgent: 'Mozilla/5.0...', ipAddress: '192.168.1.1' } : undefined
            },
            {
              id: 'msg_002',
              timestamp: '2024-01-15T10:30:15Z',
              sender: 'bot',
              content: 'I can help you with course registration! You can register through the student portal starting January 20th.',
              metadata: includeMetadata ? { responseTime: '1.2s', confidence: 0.95 } : undefined
            }
          ]
        },
        {
          id: 'conv_002',
          startDate: '2024-01-16T14:20:00Z',
          endDate: '2024-01-16T14:35:00Z',
          messageCount: 12,
          topic: 'Library Hours',
          messages: [
            {
              id: 'msg_003',
              timestamp: '2024-01-16T14:20:00Z',
              sender: 'user',
              content: 'What are the library hours during finals week?'
            },
            {
              id: 'msg_004',
              timestamp: '2024-01-16T14:20:10Z',
              sender: 'bot',
              content: 'During finals week, the library extends its hours:\n\nMonday-Thursday: 7:00 AM - 2:00 AM\nFriday: 7:00 AM - 10:00 PM\nSaturday: 9:00 AM - 10:00 PM\nSunday: 10:00 AM - 2:00 AM'
            }
          ]
        }
      ]
    };
  };

  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      // Simulate export process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const data = generateMockData();
      let content = '';
      let filename = '';
      let mimeType = '';

      switch (exportFormat) {
        case 'json':
          content = JSON.stringify(data, null, 2);
          filename = `campusbot-conversations-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
          mimeType = 'application/json';
          break;
        case 'csv':
          const csvHeaders = 'Conversation ID,Date,Sender,Message,Topic\n';
          const csvRows = data?.conversations?.flatMap(conv => 
            conv?.messages?.map(msg => 
              `"${conv?.id}","${msg?.timestamp}","${msg?.sender}","${msg?.content?.replace(/"/g, '""')}","${conv?.topic}"`
            )
          )?.join('\n');
          content = csvHeaders + csvRows;
          filename = `campusbot-conversations-${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
          mimeType = 'text/csv';
          break;
        case 'txt':
          content = data?.conversations?.map(conv => {
            const header = `=== Conversation: ${conv?.topic} ===\nDate: ${conv?.startDate}\nMessages: ${conv?.messageCount}\n\n`;
            const messages = conv?.messages?.map(msg => 
              `[${msg?.timestamp}] ${msg?.sender}: ${msg?.content}`
            )?.join('\n');
            return header + messages;
          })?.join('\n\n' + '='?.repeat(50) + '\n\n');
          filename = `campusbot-conversations-${new Date()?.toISOString()?.split('T')?.[0]}.txt`;
          mimeType = 'text/plain';
          break;
        case 'html':
          content = `
            <!DOCTYPE html>
            <html>
            <head>
              <title>CampusBot Conversation Export</title>
              <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .conversation { border: 1px solid #ddd; margin: 20px 0; padding: 15px; border-radius: 8px; }
                .message { margin: 10px 0; padding: 8px; border-radius: 4px; }
                .user { background-color: #e3f2fd; text-align: right; }
                .bot { background-color: #f5f5f5; }
                .timestamp { font-size: 0.8em; color: #666; }
              </style>
            </head>
            <body>
              <h1>CampusBot Conversation Export</h1>
              <p>Export Date: ${new Date()?.toLocaleDateString()}</p>
              ${data?.conversations?.map(conv => `
                <div class="conversation">
                  <h2>${conv?.topic}</h2>
                  <p><strong>Date:</strong> ${new Date(conv.startDate)?.toLocaleDateString()}</p>
                  <p><strong>Messages:</strong> ${conv?.messageCount}</p>
                  ${conv?.messages?.map(msg => `
                    <div class="message ${msg?.sender}">
                      <div><strong>${msg?.sender === 'user' ? 'You' : 'CampusBot'}:</strong> ${msg?.content}</div>
                      <div class="timestamp">${new Date(msg.timestamp)?.toLocaleString()}</div>
                    </div>
                  `)?.join('')}
                </div>
              `)?.join('')}
            </body>
            </html>
          `;
          filename = `campusbot-conversations-${new Date()?.toISOString()?.split('T')?.[0]}.html`;
          mimeType = 'text/html';
          break;
        case 'pdf': // For PDF, we'll create a simple text version since actual PDF generation requires additional libraries
          content = `CampusBot Conversation Export\nExport Date: ${new Date()?.toLocaleDateString()}\n\n${
            data?.conversations?.map(conv => {
              const header = `Conversation: ${conv?.topic}\nDate: ${conv?.startDate}\nMessages: ${conv?.messageCount}\n\n`;
              const messages = conv?.messages?.map(msg => 
                `[${msg?.timestamp}] ${msg?.sender}: ${msg?.content}`
              )?.join('\n');
              return header + messages;
            })?.join('\n\n' + '='?.repeat(50) + '\n\n')
          }`;
          filename = `campusbot-conversations-${new Date()?.toISOString()?.split('T')?.[0]}.pdf`;
          mimeType = 'application/pdf';
          break;
      }

      // Create and download file
      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body?.appendChild(a);
      a?.click();
      document.body?.removeChild(a);
      URL.revokeObjectURL(url);

    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
          <Icon name="Download" size={20} className="text-success" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Export Data</h3>
          <p className="text-sm text-muted-foreground">Download your conversation history and data</p>
        </div>
      </div>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Select
              label="Export Format"
              description="Choose the format for your exported data"
              options={formatOptions}
              value={exportFormat}
              onChange={setExportFormat}
              className="mb-4"
            />
          </div>

          <div>
            <Select
              label="Date Range"
              description="Select which conversations to export"
              options={dateRangeOptions}
              value={dateRange}
              onChange={setDateRange}
              className="mb-4"
            />
          </div>
        </div>

        {dateRange === 'custom' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e?.target?.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e?.target?.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>
        )}

        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Export Options</h4>
          
          <Checkbox
            label="Include metadata"
            description="Include technical details like timestamps, response times, and confidence scores"
            checked={includeMetadata}
            onChange={(e) => setIncludeMetadata(e?.target?.checked)}
          />

          <Checkbox
            label="Include attachments"
            description="Include file attachments and media shared in conversations"
            checked={includeAttachments}
            onChange={(e) => setIncludeAttachments(e?.target?.checked)}
          />
        </div>

        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={16} className="text-muted-foreground mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <p className="font-medium mb-1">Export Information</p>
              <ul className="space-y-1">
                <li>• Estimated conversations: 45</li>
                <li>• Estimated messages: 234</li>
                <li>• File size: ~2.5 MB</li>
                <li>• Export includes all conversation data from your selected date range</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={handleExport}
            loading={isExporting}
            iconName="Download"
            iconPosition="left"
            className="w-full sm:w-auto"
            disabled={dateRange === 'custom' && (!startDate || !endDate)}
          >
            {isExporting ? 'Preparing Export...' : 'Export Data'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExportSettings;