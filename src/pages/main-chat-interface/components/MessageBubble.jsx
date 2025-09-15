import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MessageBubble = ({ message, isUser, onReaction, onCopy, onDelete }) => {
  const [showActions, setShowActions] = useState(false);
  const [copied, setCopied] = useState(false);

  const formatTime = (timestamp) => {
    return new Date(timestamp)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(message?.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      onCopy?.(message?.id);
    } catch (err) {
      console.error('Failed to copy message:', err);
    }
  };

  const renderAttachment = (attachment) => {
    switch (attachment?.type) {
      case 'image':
        return (
          <div className="mt-2">
            <Image
              src={attachment?.url}
              alt={attachment?.name}
              className="max-w-xs rounded-lg cursor-pointer hover:opacity-90 transition-smooth"
              onClick={() => window.open(attachment?.url, '_blank')}
            />
          </div>
        );
      case 'file':
        return (
          <div className="mt-2 p-3 bg-muted rounded-lg border border-border max-w-xs">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="File" size={20} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {attachment?.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {attachment?.size}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => window.open(attachment?.url, '_blank')}
              >
                <Icon name="Download" size={16} />
              </Button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={`flex items-start space-x-3 mb-4 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        {isUser ? (
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <Icon name="User" size={16} color="white" />
          </div>
        ) : (
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <Icon name="Bot" size={16} color="white" />
          </div>
        )}
      </div>
      {/* Message Content */}
      <div className={`flex-1 max-w-xs sm:max-w-md lg:max-w-lg ${isUser ? 'flex flex-col items-end' : ''}`}>
        <div
          className={`relative px-4 py-3 rounded-2xl ${
            isUser
              ? 'bg-primary text-primary-foreground rounded-br-md'
              : 'bg-muted text-foreground rounded-bl-md'
          }`}
        >
          {/* Message Status */}
          {message?.status && (
            <div className={`absolute -top-2 ${isUser ? 'right-2' : 'left-2'}`}>
              {message?.status === 'sending' && (
                <Icon name="Clock" size={12} className="text-muted-foreground" />
              )}
              {message?.status === 'sent' && (
                <Icon name="Check" size={12} className="text-muted-foreground" />
              )}
              {message?.status === 'delivered' && (
                <Icon name="CheckCheck" size={12} className="text-muted-foreground" />
              )}
              {message?.status === 'error' && (
                <Icon name="AlertCircle" size={12} className="text-destructive" />
              )}
            </div>
          )}

          {/* Message Text */}
          <p className="text-sm whitespace-pre-wrap break-words">
            {message?.content}
          </p>

          {/* Attachments */}
          {message?.attachment && renderAttachment(message?.attachment)}

          {/* Timestamp */}
          <div className={`mt-2 text-xs opacity-70 ${isUser ? 'text-right' : 'text-left'}`}>
            {formatTime(message?.timestamp)}
          </div>
        </div>

        {/* Message Actions */}
        {showActions && (
          <div className={`flex items-center space-x-1 mt-2 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCopy}
              className="h-6 w-6"
            >
              <Icon name={copied ? "Check" : "Copy"} size={12} />
            </Button>
            
            {!isUser && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onReaction?.(message?.id, 'like')}
                  className="h-6 w-6"
                >
                  <Icon name="ThumbsUp" size={12} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onReaction?.(message?.id, 'dislike')}
                  className="h-6 w-6"
                >
                  <Icon name="ThumbsDown" size={12} />
                </Button>
              </>
            )}
            
            {isUser && onDelete && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(message?.id)}
                className="h-6 w-6 text-destructive hover:text-destructive"
              >
                <Icon name="Trash2" size={12} />
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;