import React from 'react';

const TypingIndicator = ({ isVisible, userName = "CampusBot" }) => {
  if (!isVisible) return null;

  return (
    <div className="flex items-start space-x-3 mb-4">
      {/* Bot Avatar */}
      <div className="flex-shrink-0">
        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
          <svg
            className="w-4 h-4 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V19C3 20.1 3.9 21 5 21H11V19H5V3H13V9H21Z" />
          </svg>
        </div>
      </div>

      {/* Typing Bubble */}
      <div className="bg-muted text-foreground px-4 py-3 rounded-2xl rounded-bl-md max-w-xs">
        <div className="flex items-center space-x-1">
          <span className="text-sm text-muted-foreground">{userName} is typing</span>
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;