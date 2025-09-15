import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConversationHeader = ({ 
  conversation, 
  onToggleSidebar, 
  onExportConversation, 
  onRateConversation,
  onClearConversation,
  isConnected = true 
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef?.current && !menuRef?.current?.contains(event?.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleRatingSubmit = () => {
    onRateConversation?.(conversation?.id, rating, feedback);
    setShowRatingModal(false);
    setRating(0);
    setFeedback('');
  };

  const exportOptions = [
    { label: 'Export as PDF', value: 'pdf', icon: 'FileText' },
    { label: 'Export as Text', value: 'txt', icon: 'File' },
    { label: 'Copy to Clipboard', value: 'clipboard', icon: 'Copy' }
  ];

  return (
    <>
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        {/* Left Side */}
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleSidebar}
            className="lg:hidden"
          >
            <Icon name="Menu" size={20} />
          </Button>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
              <Icon name="Bot" size={20} color="white" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">
                {conversation?.title || 'CampusBot Assistant'}
              </h1>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-success' : 'bg-destructive'}`} />
                <span className="text-xs text-muted-foreground">
                  {isConnected ? 'Online' : 'Reconnecting...'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-2">
          {/* Connection Status */}
          {!isConnected && (
            <div className="flex items-center space-x-2 px-3 py-1 bg-warning/10 text-warning rounded-full">
              <Icon name="Wifi" size={14} />
              <span className="text-xs font-medium">Offline</span>
            </div>
          )}

          {/* Menu */}
          <div className="relative" ref={menuRef}>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowMenu(!showMenu)}
            >
              <Icon name="MoreVertical" size={20} />
            </Button>

            {showMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-floating z-50">
                <div className="py-1">
                  <button
                    onClick={() => {
                      setShowRatingModal(true);
                      setShowMenu(false);
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                  >
                    <Icon name="Star" size={14} />
                    <span>Rate Conversation</span>
                  </button>

                  <div className="border-t border-border my-1" />

                  {exportOptions?.map((option) => (
                    <button
                      key={option?.value}
                      onClick={() => {
                        onExportConversation?.(option?.value);
                        setShowMenu(false);
                      }}
                      className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                    >
                      <Icon name={option?.icon} size={14} />
                      <span>{option?.label}</span>
                    </button>
                  ))}

                  <div className="border-t border-border my-1" />

                  <button
                    onClick={() => {
                      onClearConversation?.(conversation?.id);
                      setShowMenu(false);
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-destructive hover:bg-destructive/10 transition-smooth"
                  >
                    <Icon name="Trash2" size={14} />
                    <span>Clear Conversation</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Rating Modal */}
      {showRatingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-100">
          <div className="bg-card rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Rate this conversation
            </h3>

            {/* Star Rating */}
            <div className="flex items-center space-x-1 mb-4">
              {[1, 2, 3, 4, 5]?.map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 transition-smooth"
                >
                  <Icon
                    name="Star"
                    size={24}
                    className={star <= rating ? 'text-warning fill-current' : 'text-muted-foreground'}
                  />
                </button>
              ))}
            </div>

            {/* Feedback */}
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e?.target?.value)}
              placeholder="Share your feedback (optional)"
              className="w-full px-3 py-2 border border-border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              rows={3}
            />

            {/* Actions */}
            <div className="flex items-center justify-end space-x-3 mt-4">
              <Button
                variant="ghost"
                onClick={() => setShowRatingModal(false)}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                onClick={handleRatingSubmit}
                disabled={rating === 0}
              >
                Submit Rating
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ConversationHeader;