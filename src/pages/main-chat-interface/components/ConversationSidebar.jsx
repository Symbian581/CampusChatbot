import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ConversationSidebar = ({ 
  isOpen, 
  onToggle, 
  conversations, 
  activeConversationId, 
  onConversationSelect,
  onNewConversation 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredConversations, setFilteredConversations] = useState(conversations);
  const sidebarRef = useRef(null);

  useEffect(() => {
    const filtered = conversations?.filter(conv =>
      conv?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      conv?.lastMessage?.toLowerCase()?.includes(searchQuery?.toLowerCase())
    );
    setFilteredConversations(filtered);
  }, [searchQuery, conversations]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef?.current && !sidebarRef?.current?.contains(event?.target) && isOpen) {
        onToggle();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onToggle]);

  const formatTime = (timestamp) => {
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffInHours = (now - messageTime) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return messageTime?.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } else if (diffInHours < 168) {
      return messageTime?.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return messageTime?.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" />
      )}
      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-80 bg-card border-r border-border z-50 transform transition-transform duration-300 ease-in-out lg:relative lg:top-0 lg:translate-x-0 lg:z-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">Conversations</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggle}
                className="lg:hidden"
              >
                <Icon name="X" size={20} />
              </Button>
            </div>

            {/* New Conversation Button */}
            <Button
              variant="default"
              fullWidth
              iconName="Plus"
              iconPosition="left"
              onClick={onNewConversation}
              className="mb-4"
            >
              New Chat
            </Button>

            {/* Search */}
            <Input
              type="search"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="w-full"
            />
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations?.length === 0 ? (
              <div className="p-4 text-center">
                <Icon name="MessageCircle" size={48} className="mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  {searchQuery ? 'No conversations found' : 'No conversations yet'}
                </p>
              </div>
            ) : (
              <div className="p-2">
                {filteredConversations?.map((conversation) => (
                  <button
                    key={conversation?.id}
                    onClick={() => onConversationSelect(conversation?.id)}
                    className={`w-full p-3 rounded-lg text-left transition-smooth hover:bg-muted mb-2 ${
                      activeConversationId === conversation?.id
                        ? 'bg-primary/10 border border-primary/20' :'bg-transparent'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-sm text-foreground truncate mb-1">
                          {conversation?.title}
                        </h3>
                        <p className="text-xs text-muted-foreground truncate">
                          {conversation?.lastMessage}
                        </p>
                      </div>
                      <div className="flex flex-col items-end ml-2">
                        <span className="text-xs text-muted-foreground">
                          {formatTime(conversation?.timestamp)}
                        </span>
                        {conversation?.unreadCount > 0 && (
                          <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full mt-1">
                            {conversation?.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ConversationSidebar;