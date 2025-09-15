import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ConversationModal = ({ conversation, isOpen, onClose, onAssign, onAddNote, adminList }) => {
  const [selectedAdmin, setSelectedAdmin] = useState('');
  const [newNote, setNewNote] = useState('');
  const [activeTab, setActiveTab] = useState('conversation');

  if (!isOpen || !conversation) return null;

  const adminOptions = adminList?.map(admin => ({
    value: admin?.id,
    label: admin?.name
  }));

  const tabs = [
    { id: 'conversation', label: 'Conversation', icon: 'MessageCircle' },
    { id: 'notes', label: 'Internal Notes', icon: 'FileText' },
    { id: 'details', label: 'User Details', icon: 'User' }
  ];

  const handleAssign = () => {
    if (selectedAdmin) {
      onAssign(conversation?.id, selectedAdmin);
      setSelectedAdmin('');
    }
  };

  const handleAddNote = () => {
    if (newNote?.trim()) {
      onAddNote(conversation?.id, newNote);
      setNewNote('');
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-error text-error-foreground';
      case 'medium':
        return 'bg-warning text-warning-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const renderConversationTab = () => (
    <div className="space-y-4">
      {conversation?.messages?.map((message, index) => (
        <div key={index} className={`flex ${message?.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
          <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
            message?.sender === 'user' ?'bg-muted text-foreground' :'bg-primary text-primary-foreground'
          }`}>
            <p className="text-sm">{message?.content}</p>
            <p className="text-xs opacity-70 mt-1">{message?.timestamp}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const renderNotesTab = () => (
    <div className="space-y-4">
      <div className="space-y-3">
        {conversation?.internalNotes?.map((note, index) => (
          <div key={index} className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">{note?.author}</span>
              <span className="text-xs text-muted-foreground">{note?.timestamp}</span>
            </div>
            <p className="text-sm text-foreground">{note?.content}</p>
          </div>
        )) || (
          <p className="text-sm text-muted-foreground text-center py-4">No internal notes yet.</p>
        )}
      </div>
      
      <div className="border-t border-border pt-4">
        <Input
          label="Add Internal Note"
          type="text"
          placeholder="Enter note for other admins..."
          value={newNote}
          onChange={(e) => setNewNote(e?.target?.value)}
          className="mb-2"
        />
        <Button
          variant="default"
          onClick={handleAddNote}
          disabled={!newNote?.trim()}
          iconName="Plus"
          iconPosition="left"
          size="sm"
        >
          Add Note
        </Button>
      </div>
    </div>
  );

  const renderDetailsTab = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-muted-foreground">Name</label>
            <p className="text-sm text-foreground">{conversation?.userName}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">User Type</label>
            <p className="text-sm text-foreground">{conversation?.userType}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Email</label>
            <p className="text-sm text-foreground">{conversation?.userEmail || 'Not provided'}</p>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-muted-foreground">Language</label>
            <p className="text-sm text-foreground">{conversation?.language?.toUpperCase()}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Category</label>
            <p className="text-sm text-foreground">{conversation?.category}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-muted-foreground">Session Duration</label>
            <p className="text-sm text-foreground">{conversation?.sessionDuration || 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-200 p-4">
      <div className="bg-card border border-border rounded-lg shadow-floating max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-semibold text-foreground">Conversation Details</h2>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(conversation?.priority)}`}>
                {conversation?.priority?.toUpperCase()}
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
            >
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 mt-4">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                  activeTab === tab?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-h-96 overflow-y-auto">
          {activeTab === 'conversation' && renderConversationTab()}
          {activeTab === 'notes' && renderNotesTab()}
          {activeTab === 'details' && renderDetailsTab()}
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Select
                placeholder="Assign to admin"
                options={adminOptions}
                value={selectedAdmin}
                onChange={setSelectedAdmin}
                className="w-48"
              />
              <Button
                variant="default"
                onClick={handleAssign}
                disabled={!selectedAdmin}
                iconName="UserCheck"
                iconPosition="left"
              >
                Assign
              </Button>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                onClick={onClose}
              >
                Close
              </Button>
              <Button
                variant="default"
                iconName="ExternalLink"
                iconPosition="left"
              >
                Open Chat
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversationModal;