import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const QuickActions = ({ onBulkAssign, onPriorityAdjust, onSendBroadcast, adminList }) => {
  const [showBulkAssign, setShowBulkAssign] = useState(false);
  const [showPriorityAdjust, setShowPriorityAdjust] = useState(false);
  const [showBroadcast, setShowBroadcast] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState('');
  const [newPriority, setNewPriority] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');

  const adminOptions = adminList?.map(admin => ({
    value: admin?.id,
    label: admin?.name
  }));

  const priorityOptions = [
    { value: 'high', label: 'High Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'low', label: 'Low Priority' }
  ];

  const handleBulkAssign = () => {
    if (selectedAdmin) {
      onBulkAssign(selectedAdmin);
      setSelectedAdmin('');
      setShowBulkAssign(false);
    }
  };

  const handlePriorityAdjust = () => {
    if (newPriority) {
      onPriorityAdjust(newPriority);
      setNewPriority('');
      setShowPriorityAdjust(false);
    }
  };

  const handleSendBroadcast = () => {
    if (broadcastMessage?.trim()) {
      onSendBroadcast(broadcastMessage);
      setBroadcastMessage('');
      setShowBroadcast(false);
    }
  };

  const quickActionButtons = [
    {
      id: 'bulk-assign',
      label: 'Bulk Assign',
      icon: 'Users',
      color: 'primary',
      action: () => setShowBulkAssign(!showBulkAssign)
    },
    {
      id: 'priority-adjust',
      label: 'Adjust Priority',
      icon: 'AlertTriangle',
      color: 'warning',
      action: () => setShowPriorityAdjust(!showPriorityAdjust)
    },
    {
      id: 'broadcast',
      label: 'Broadcast Message',
      icon: 'Megaphone',
      color: 'accent',
      action: () => setShowBroadcast(!showBroadcast)
    },
    {
      id: 'auto-responses',
      label: 'Auto Responses',
      icon: 'Bot',
      color: 'secondary',
      action: () => console.log('Auto responses')
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-floating">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
      </div>
      <div className="p-6 space-y-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {quickActionButtons?.map((button) => (
            <Button
              key={button?.id}
              variant="outline"
              onClick={button?.action}
              iconName={button?.icon}
              iconPosition="left"
              className="justify-start"
            >
              {button?.label}
            </Button>
          ))}
        </div>

        {/* Bulk Assignment Panel */}
        {showBulkAssign && (
          <div className="bg-muted/30 rounded-lg p-4 space-y-4">
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={16} className="text-primary" />
              <h4 className="font-medium text-foreground">Bulk Assignment</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Assign to Admin"
                placeholder="Select admin"
                options={adminOptions}
                value={selectedAdmin}
                onChange={setSelectedAdmin}
              />
              <div className="flex items-end space-x-2">
                <Button
                  variant="default"
                  onClick={handleBulkAssign}
                  disabled={!selectedAdmin}
                  iconName="Check"
                  iconPosition="left"
                >
                  Assign Selected
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowBulkAssign(false)}
                  iconName="X"
                  iconPosition="left"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Priority Adjustment Panel */}
        {showPriorityAdjust && (
          <div className="bg-muted/30 rounded-lg p-4 space-y-4">
            <div className="flex items-center space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-warning" />
              <h4 className="font-medium text-foreground">Priority Adjustment</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="New Priority Level"
                placeholder="Select priority"
                options={priorityOptions}
                value={newPriority}
                onChange={setNewPriority}
              />
              <div className="flex items-end space-x-2">
                <Button
                  variant="default"
                  onClick={handlePriorityAdjust}
                  disabled={!newPriority}
                  iconName="Check"
                  iconPosition="left"
                >
                  Update Priority
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowPriorityAdjust(false)}
                  iconName="X"
                  iconPosition="left"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Broadcast Message Panel */}
        {showBroadcast && (
          <div className="bg-muted/30 rounded-lg p-4 space-y-4">
            <div className="flex items-center space-x-2">
              <Icon name="Megaphone" size={16} className="text-accent" />
              <h4 className="font-medium text-foreground">Broadcast Message</h4>
            </div>
            <div className="space-y-4">
              <Input
                label="Message"
                type="text"
                placeholder="Enter broadcast message..."
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e?.target?.value)}
              />
              <div className="flex items-center space-x-2">
                <Button
                  variant="default"
                  onClick={handleSendBroadcast}
                  disabled={!broadcastMessage?.trim()}
                  iconName="Send"
                  iconPosition="left"
                >
                  Send Broadcast
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowBroadcast(false)}
                  iconName="X"
                  iconPosition="left"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* System Status */}
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-foreground">System Status: Online</span>
            </div>
            <div className="text-xs text-muted-foreground">
              Last updated: {new Date()?.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;