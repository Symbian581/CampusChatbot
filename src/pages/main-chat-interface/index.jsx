import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ConversationSidebar from './components/ConversationSidebar';
import ConversationHeader from './components/ConversationHeader';
import MessageBubble from './components/MessageBubble';
import MessageInput from './components/MessageInput';
import TypingIndicator from './components/TypingIndicator';

import Icon from '../../components/AppIcon';

const MainChatInterface = () => {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [activeConversationId, setActiveConversationId] = useState('conv-1');

  // Mock user data
  const currentUser = {
    id: 'user-1',
    name: 'Shashi Bhushan',
    email: 'shashibhushan@university.edu',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
  };

  // Mock conversations data
  const [conversations, setConversations] = useState([
    {
      id: 'conv-1',
      title: 'Library Hours & Study Spaces',
      lastMessage: 'The library is open until 11 PM on weekdays.',
      timestamp: new Date(Date.now() - 300000),
      unreadCount: 0
    },
    {
      id: 'conv-2',
      title: 'Class Registration Help',
      lastMessage: 'You can register for classes through the student portal.',
      timestamp: new Date(Date.now() - 3600000),
      unreadCount: 2
    },
    {
      id: 'conv-3',
      title: 'Campus Map & Directions',
      lastMessage: 'The student center is located in building A.',
      timestamp: new Date(Date.now() - 86400000),
      unreadCount: 0
    },
    {
      id: 'conv-4',
      title: 'Financial Aid Questions',
      lastMessage: 'Your FAFSA application has been processed.',
      timestamp: new Date(Date.now() - 172800000),
      unreadCount: 1
    }
  ]);

  // Mock messages data
  const [messages, setMessages] = useState([
    {
      id: 'msg-1',
      content: 'Hello! I\'m CampusBot, your virtual assistant. How can I help you today?',
      timestamp: new Date(Date.now() - 1800000),
      isUser: false,
      status: 'delivered'
    },
    {
      id: 'msg-2',
      content: 'Hi! I need to know the library hours for this week.',
      timestamp: new Date(Date.now() - 1500000),
      isUser: true,
      status: 'delivered'
    },
    {
      id: 'msg-3',
      content: `The library hours for this week are:\n\nMonday - Thursday: 7:00 AM - 11:00 PM\nFriday: 7:00 AM - 9:00 PM\nSaturday: 9:00 AM - 8:00 PM\nSunday: 10:00 AM - 10:00 PM\n\nWould you like information about study room reservations as well?`,
      timestamp: new Date(Date.now() - 1200000),
      isUser: false,
      status: 'delivered'
    },
    {
      id: 'msg-4',
      content: 'Yes, please! How do I reserve a study room?',
      timestamp: new Date(Date.now() - 900000),
      isUser: true,
      status: 'delivered'
    },
    {
      id: 'msg-5',
      content: `You can reserve study rooms through the library website or mobile app:\n\n1. Go to library.university.edu\n2. Click "Reserve a Room"\n3. Select your preferred date and time\n4. Choose room capacity (2-8 people)\n5. Confirm with your student ID\n\nRooms can be reserved up to 7 days in advance. Is there anything else you'd like to know about library services?`,timestamp: new Date(Date.now() - 600000),isUser: false,status: 'delivered',
      attachment: {
        type: 'file',name: 'Library_Services_Guide.pdf',size: '2.3 MB',url: '#'
      }
    }
  ]);

  const activeConversation = conversations?.find(conv => conv?.id === activeConversationId);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Simulate connection status changes
    const interval = setInterval(() => {
      setIsConnected(prev => Math.random() > 0.1 ? true : prev);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (content) => {
    const newMessage = {
      id: `msg-${Date.now()}`,
      content,
      timestamp: new Date(),
      isUser: true,
      status: 'sending'
    };

    setMessages(prev => [...prev, newMessage]);

    // Update message status to sent
    setTimeout(() => {
      setMessages(prev => 
        prev?.map(msg => 
          msg?.id === newMessage?.id 
            ? { ...msg, status: 'sent' }
            : msg
        )
      );
    }, 500);

    // Simulate bot typing
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      setIsTyping(false);
      
      const botResponse = {
        id: `msg-${Date.now() + 1}`,
        content: generateBotResponse(content),
        timestamp: new Date(),
        isUser: false,
        status: 'delivered'
      };

      setMessages(prev => [...prev, botResponse]);

      // Update conversation
      setConversations(prev =>
        prev?.map(conv =>
          conv?.id === activeConversationId
            ? {
                ...conv,
                lastMessage: botResponse?.content?.substring(0, 50) + '...',
                timestamp: new Date()
              }
            : conv
        )
      );
    }, 2000);

    // Update message status to delivered
    setTimeout(() => {
      setMessages(prev => 
        prev?.map(msg => 
          msg?.id === newMessage?.id 
            ? { ...msg, status: 'delivered' }
            : msg
        )
      );
    }, 1000);
  };

  const generateBotResponse = (userMessage) => {
    const responses = {
      'library': `The library is open Monday-Thursday 7 AM to 11 PM, Friday 7 AM to 9 PM, Saturday 9 AM to 8 PM, and Sunday 10 AM to 10 PM. You can also access our 24/7 study areas with your student ID.`,
      'register': `To register for classes:\n1. Log into the student portal\n2. Go to "Course Registration"\n3. Search for available courses\n4. Add courses to your cart\n5. Review and submit\n\nRegistration opens based on your class standing and credit hours.`,
      'campus': `The campus map is available at map.university.edu. Key locations:\n• Student Center: Building A\n• Library: Building B\n• Dining Hall: Building C\n• Gym: Building D\n\nWould you like directions to a specific building?`,
      'advisor': `To contact your academic advisor:\n• Check your student portal for advisor contact info\n• Schedule appointments through the advising system\n• Visit the Academic Success Center in Building E\n• Call (555) 123-4567 for urgent matters`,
      'default': `I understand you're asking about "${userMessage}". Let me help you with that. Could you provide more specific details so I can give you the most accurate information?`
    };

    const lowerMessage = userMessage?.toLowerCase();
    
    if (lowerMessage?.includes('library') || lowerMessage?.includes('study')) {
      return responses?.library;
    } else if (lowerMessage?.includes('register') || lowerMessage?.includes('class')) {
      return responses?.register;
    } else if (lowerMessage?.includes('campus') || lowerMessage?.includes('map') || lowerMessage?.includes('building')) {
      return responses?.campus;
    } else if (lowerMessage?.includes('advisor') || lowerMessage?.includes('academic')) {
      return responses?.advisor;
    } else {
      return responses?.default;
    }
  };

  const handleFileUpload = (file) => {
    const fileMessage = {
      id: `msg-${Date.now()}`,
      content: `Uploaded file: ${file?.name}`,
      timestamp: new Date(),
      isUser: true,
      status: 'sending',
      attachment: {
        type: file?.type?.startsWith('image/') ? 'image' : 'file',
        name: file?.name,
        size: `${(file?.size / 1024 / 1024)?.toFixed(1)} MB`,
        url: URL.createObjectURL(file)
      }
    };

    setMessages(prev => [...prev, fileMessage]);

    // Simulate processing
    setTimeout(() => {
      setMessages(prev => 
        prev?.map(msg => 
          msg?.id === fileMessage?.id 
            ? { ...msg, status: 'delivered' }
            : msg
        )
      );

      // Bot response for file upload
      const botResponse = {
        id: `msg-${Date.now() + 1}`,
        content: `I've received your file "${file?.name}". I'll review it and get back to you with relevant information. If this is a document that requires human review, I'll escalate it to our support team.`,timestamp: new Date(),isUser: false,status: 'delivered'
      };

      setMessages(prev => [...prev, botResponse]);
    }, 1500);
  };

  const handleNewConversation = () => {
    const newConversation = {
      id: `conv-${Date.now()}`,
      title: 'New Conversation',
      lastMessage: 'Started a new conversation',
      timestamp: new Date(),
      unreadCount: 0
    };

    setConversations(prev => [newConversation, ...prev]);
    setActiveConversationId(newConversation?.id);
    setMessages([
      {
        id: `msg-${Date.now()}`,
        content: 'Hello! I\'m CampusBot, your virtual assistant. How can I help you today?',
        timestamp: new Date(),
        isUser: false,
        status: 'delivered'
      }
    ]);
    setIsSidebarOpen(false);
  };

  const handleConversationSelect = (conversationId) => {
    setActiveConversationId(conversationId);
    setIsSidebarOpen(false);
    
    // Mark conversation as read
    setConversations(prev =>
      prev?.map(conv =>
        conv?.id === conversationId
          ? { ...conv, unreadCount: 0 }
          : conv
      )
    );

    // Load messages for selected conversation (mock)
    // In real app, this would fetch from API
  };

  const handleExportConversation = (format) => {
    console.log(`Exporting conversation as ${format}`);
    // Export logic would go here
  };

  const handleRateConversation = (conversationId, rating, feedback) => {
    console.log(`Rating conversation ${conversationId}: ${rating} stars`, feedback);
    // Rating logic would go here
  };

  const handleClearConversation = (conversationId) => {
    setMessages([
      {
        id: `msg-${Date.now()}`,
        content: 'Hello! I\'m CampusBot, your virtual assistant. How can I help you today?',
        timestamp: new Date(),
        isUser: false,
        status: 'delivered'
      }
    ]);
  };

  const handleMessageReaction = (messageId, reaction) => {
    console.log(`Reacting to message ${messageId} with ${reaction}`);
    // Reaction logic would go here
  };

  const handleMessageCopy = (messageId) => {
    console.log(`Copied message ${messageId}`);
  };

  const handleMessageDelete = (messageId) => {
    setMessages(prev => prev?.filter(msg => msg?.id !== messageId));
  };

  const handleLanguageChange = (languageCode) => {
    setCurrentLanguage(languageCode);
    localStorage.setItem('preferredLanguage', languageCode);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        user={currentUser}
        onLanguageChange={handleLanguageChange}
        adminNotifications={0}
      />
      <div className="flex h-[calc(100vh-4rem)] pt-16">
        {/* Sidebar */}
        <ConversationSidebar
          isOpen={isSidebarOpen}
          onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          conversations={conversations}
          activeConversationId={activeConversationId}
          onConversationSelect={handleConversationSelect}
          onNewConversation={handleNewConversation}
        />

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Conversation Header */}
          <ConversationHeader
            conversation={activeConversation}
            onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
            onExportConversation={handleExportConversation}
            onRateConversation={handleRateConversation}
            onClearConversation={handleClearConversation}
            isConnected={isConnected}
          />

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages?.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Icon name="MessageCircle" size={32} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Welcome to CampusBot
                </h3>
                <p className="text-muted-foreground max-w-md">
                  I'm here to help you with campus information, academic support, and student services. 
                  Ask me anything!
                </p>
              </div>
            ) : (
              <>
                {messages?.map((message) => (
                  <MessageBubble
                    key={message?.id}
                    message={message}
                    isUser={message?.isUser}
                    onReaction={handleMessageReaction}
                    onCopy={handleMessageCopy}
                    onDelete={message?.isUser ? handleMessageDelete : undefined}
                  />
                ))}
                <TypingIndicator isVisible={isTyping} />
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-border bg-card">
            <MessageInput
              onSendMessage={handleSendMessage}
              onFileUpload={handleFileUpload}
              disabled={!isConnected}
              placeholder={isConnected ? "Type your message..." : "Reconnecting..."}
            />
          </div>
        </div>
      </div>
      {/* Mobile Bottom Navigation Spacer */}
      <div className="h-16 md:hidden" />
    </div>
  );
};

export default MainChatInterface;