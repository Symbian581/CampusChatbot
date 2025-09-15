import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MessageInput = ({ 
  onSendMessage, 
  onFileUpload, 
  disabled = false,
  placeholder = "Type your message...",
  maxLength = 2000 
}) => {
  const [message, setMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const emojiPickerRef = useRef(null);

  const commonEmojis = [
    '😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣',
    '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰',
    '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜',
    '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏',
    '👍', '👎', '👌', '🤝', '👏', '🙌', '🤞', '✌️',
    '🤟', '🤘', '👊', '✊', '🤛', '🤜', '👋', '🤚'
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (emojiPickerRef?.current && !emojiPickerRef?.current?.contains(event?.target)) {
        setShowEmojiPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (textareaRef?.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef?.current?.scrollHeight, 120)}px`;
    }
  }, [message]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (message?.trim() && !disabled) {
      onSendMessage(message?.trim());
      setMessage('');
      if (textareaRef?.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  const handleEmojiSelect = (emoji) => {
    const textarea = textareaRef?.current;
    const start = textarea?.selectionStart;
    const end = textarea?.selectionEnd;
    const newMessage = message?.slice(0, start) + emoji + message?.slice(end);
    setMessage(newMessage);
    
    // Set cursor position after emoji
    setTimeout(() => {
      textarea?.focus();
      textarea?.setSelectionRange(start + emoji?.length, start + emoji?.length);
    }, 0);
  };

  const handleFileSelect = (e) => {
    const file = e?.target?.files?.[0];
    if (file) {
      onFileUpload?.(file);
      e.target.value = ''; // Reset file input
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Voice recording logic would go here
  };

  return (
    <div className="relative">
      {/* Quick Actions */}
      <div className="mb-3 flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onSendMessage("What are the library hours?")}
          disabled={disabled}
        >
          Library Hours
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onSendMessage("How do I register for classes?")}
          disabled={disabled}
        >
          Class Registration
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onSendMessage("Where is the student center?")}
          disabled={disabled}
        >
          Campus Map
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onSendMessage("Contact academic advisor")}
          disabled={disabled}
        >
          Academic Support
        </Button>
      </div>
      {/* Emoji Picker */}
      {showEmojiPicker && (
        <div
          ref={emojiPickerRef}
          className="absolute bottom-full left-0 mb-2 bg-popover border border-border rounded-lg shadow-floating p-3 z-50 w-80"
        >
          <div className="grid grid-cols-8 gap-2">
            {commonEmojis?.map((emoji, index) => (
              <button
                key={index}
                onClick={() => handleEmojiSelect(emoji)}
                className="w-8 h-8 flex items-center justify-center rounded hover:bg-muted transition-smooth text-lg"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Input Area */}
      <form onSubmit={handleSubmit} className="flex items-end space-x-2">
        {/* File Upload */}
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileSelect}
          className="hidden"
          accept="image/*,.pdf,.doc,.docx,.txt"
        />
        
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => fileInputRef?.current?.click()}
          disabled={disabled}
          className="flex-shrink-0"
        >
          <Icon name="Paperclip" size={20} />
        </Button>

        {/* Message Input */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e?.target?.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            disabled={disabled}
            maxLength={maxLength}
            className="w-full px-4 py-3 pr-12 bg-input border border-border rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth text-sm"
            rows={1}
          />
          
          {/* Character Count */}
          {message?.length > maxLength * 0.8 && (
            <div className="absolute -top-6 right-0 text-xs text-muted-foreground">
              {message?.length}/{maxLength}
            </div>
          )}

          {/* Emoji Button */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            disabled={disabled}
            className="absolute right-2 bottom-2 h-8 w-8"
          >
            <Icon name="Smile" size={16} />
          </Button>
        </div>

        {/* Voice/Send Button */}
        {message?.trim() ? (
          <Button
            type="submit"
            variant="default"
            size="icon"
            disabled={disabled}
            className="flex-shrink-0"
          >
            <Icon name="Send" size={20} />
          </Button>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleRecording}
            disabled={disabled}
            className={`flex-shrink-0 ${isRecording ? 'text-destructive' : ''}`}
          >
            <Icon name="Mic" size={20} />
          </Button>
        )}
      </form>
    </div>
  );
};

export default MessageInput;