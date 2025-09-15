import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConversationQueue = ({ conversations, onClaimConversation, onAssignConversation, onViewConversation }) => {
  const [selectedConversations, setSelectedConversations] = useState([]);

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

  const getLanguageFlag = (language) => {
    const flags = {
      'en': '🇺🇸',
      'es': '🇪🇸',
      'fr': '🇫🇷',
      'de': '🇩🇪',
      'zh': '🇨🇳',
      'ar': '🇸🇦'
    };
    return flags?.[language] || '🌐';
  };

  const formatWaitTime = (minutes) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  const toggleSelection = (conversationId) => {
    setSelectedConversations(prev => 
      prev?.includes(conversationId)
        ? prev?.filter(id => id !== conversationId)
        : [...prev, conversationId]
    );
  };

  const handleBulkAction = (action) => {
    selectedConversations?.forEach(id => {
      if (action === 'claim') {
        onClaimConversation(id);
      }
    });
    setSelectedConversations([]);
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-floating">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Escalated Conversations</h3>
          {selectedConversations?.length > 0 && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">
                {selectedConversations?.length} selected
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkAction('claim')}
                iconName="UserCheck"
                iconPosition="left"
              >
                Bulk Claim
              </Button>
            </div>
          )}
        </div>
      </div>
      <div className="divide-y divide-border">
        {conversations?.map((conversation) => (
          <div key={conversation?.id} className="p-4 hover:bg-muted/50 transition-smooth">
            <div className="flex items-start space-x-4">
              <input
                type="checkbox"
                checked={selectedConversations?.includes(conversation?.id)}
                onChange={() => toggleSelection(conversation?.id)}
                className="mt-1 w-4 h-4 text-primary border-border rounded focus:ring-primary"
              />
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(conversation?.priority)}`}>
                    {conversation?.priority?.toUpperCase()}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {getLanguageFlag(conversation?.language)} {conversation?.language?.toUpperCase()}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Wait: {formatWaitTime(conversation?.waitTime)}
                  </span>
                </div>

                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{conversation?.userName}</p>
                    <p className="text-xs text-muted-foreground">{conversation?.userType}</p>
                  </div>
                </div>

                <p className="text-sm text-foreground mb-3 line-clamp-2">
                  {conversation?.lastMessage}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span>Category: {conversation?.category}</span>
                    <span>Messages: {conversation?.messageCount}</span>
                    <span>{conversation?.timestamp}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onViewConversation(conversation?.id)}
                      iconName="Eye"
                      iconPosition="left"
                    >
                      View
                    </Button>
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => onClaimConversation(conversation?.id)}
                      iconName="UserCheck"
                      iconPosition="left"
                    >
                      Claim
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {conversations?.length === 0 && (
        <div className="p-12 text-center">
          <Icon name="CheckCircle" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h4 className="text-lg font-medium text-foreground mb-2">All caught up!</h4>
          <p className="text-muted-foreground">No escalated conversations at the moment.</p>
        </div>
      )}
    </div>
  );
};

export default ConversationQueue;