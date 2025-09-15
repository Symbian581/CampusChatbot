import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConversationCard = ({ 
  conversation, 
  isSelected, 
  onSelect, 
  onView, 
  onExport, 
  onArchive, 
  onShare,
  isMobile = false 
}) => {
  const getTagColor = (category) => {
    const colors = {
      'academic': 'bg-blue-100 text-blue-800',
      'administrative': 'bg-green-100 text-green-800',
      'technical': 'bg-purple-100 text-purple-800',
      'general': 'bg-gray-100 text-gray-800',
      'urgent': 'bg-red-100 text-red-800',
      'resolved': 'bg-emerald-100 text-emerald-800'
    };
    return colors?.[category] || colors?.['general'];
  };

  const formatDate = (date) => {
    const now = new Date();
    const conversationDate = new Date(date);
    const diffTime = Math.abs(now - conversationDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    return conversationDate?.toLocaleDateString();
  };

  const getLanguageFlag = (langCode) => {
    const flags = {
      'en': '🇺🇸',
      'es': '🇪🇸',
      'fr': '🇫🇷',
      'de': '🇩🇪',
      'zh': '🇨🇳',
      'ar': '🇸🇦'
    };
    return flags?.[langCode] || '🌐';
  };

  if (isMobile) {
    return (
      <div className="bg-card border border-border rounded-lg p-4 mb-3 shadow-conversation">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={isSelected}
              onChange={(e) => onSelect(conversation?.id, e?.target?.checked)}
              className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
            />
            <div className="flex items-center space-x-2">
              <span className="text-sm">{getLanguageFlag(conversation?.language)}</span>
              {conversation?.escalated && (
                <Icon name="AlertTriangle" size={14} className="text-warning" />
              )}
            </div>
          </div>
          <span className="text-xs text-muted-foreground">
            {formatDate(conversation?.timestamp)}
          </span>
        </div>
        <div className="mb-3">
          <p className="text-sm font-medium text-foreground mb-1 line-clamp-2">
            {conversation?.title}
          </p>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {conversation?.preview}
          </p>
        </div>
        <div className="flex flex-wrap gap-1 mb-3">
          {conversation?.tags?.map((tag, index) => (
            <span
              key={index}
              className={`px-2 py-1 rounded-full text-xs font-medium ${getTagColor(tag?.category)}`}
            >
              {tag?.name}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {[...Array(5)]?.map((_, i) => (
                <Icon
                  key={i}
                  name="Star"
                  size={12}
                  className={i < conversation?.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              {conversation?.messageCount} messages
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onView(conversation?.id)}
            iconName="Eye"
            iconSize={14}
          >
            View
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-card border border-border rounded-lg p-4 hover:shadow-floating transition-smooth">
      <div className="flex items-start space-x-4">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={(e) => onSelect(conversation?.id, e?.target?.checked)}
          className="mt-1 w-4 h-4 text-primary border-border rounded focus:ring-primary"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-medium text-foreground truncate">
                {conversation?.title}
              </h3>
              <span className="text-sm">{getLanguageFlag(conversation?.language)}</span>
              {conversation?.escalated && (
                <Icon name="AlertTriangle" size={14} className="text-warning" />
              )}
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">
              {formatDate(conversation?.timestamp)}
            </span>
          </div>

          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {conversation?.preview}
          </p>

          <div className="flex flex-wrap gap-1 mb-3">
            {conversation?.tags?.map((tag, index) => (
              <span
                key={index}
                className={`px-2 py-1 rounded-full text-xs font-medium ${getTagColor(tag?.category)}`}
              >
                {tag?.name}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                {[...Array(5)]?.map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={12}
                    className={i < conversation?.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">
                {conversation?.messageCount} messages
              </span>
            </div>

            <div className="opacity-0 group-hover:opacity-100 transition-smooth flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onView(conversation?.id)}
                iconName="Eye"
                iconSize={14}
              >
                View
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onExport(conversation?.id)}
                iconName="Download"
                iconSize={14}
              >
                Export
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onShare(conversation?.id)}
                iconName="Share"
                iconSize={14}
              >
                Share
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onArchive(conversation?.id)}
                iconName="Archive"
                iconSize={14}
              >
                Archive
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversationCard;