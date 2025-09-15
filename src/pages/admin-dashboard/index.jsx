import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import MetricsCard from './components/MetricsCard';
import ConversationQueue from './components/ConversationQueue';
import FilterControls from './components/FilterControls';
import AnalyticsPanel from './components/AnalyticsPanel';
import QuickActions from './components/QuickActions';
import ConversationModal from './components/ConversationModal';

const AdminDashboard = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    priority: 'all',
    language: 'all',
    userType: 'all',
    category: 'all',
    sortBy: 'newest',
    search: ''
  });

  // Mock data
  const mockUser = {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@university.edu",
    role: "admin"
  };

  const mockMetrics = [
    {
      title: "Active Conversations",
      value: "47",
      change: "+12%",
      changeType: "increase",
      icon: "MessageCircle",
      color: "primary"
    },
    {
      title: "Pending Escalations",
      value: "8",
      change: "-3",
      changeType: "decrease",
      icon: "AlertTriangle",
      color: "warning"
    },
    {
      title: "Avg Response Time",
      value: "2.4m",
      change: "-15%",
      changeType: "decrease",
      icon: "Clock",
      color: "success"
    },
    {
      title: "Satisfaction Rate",
      value: "94%",
      change: "+2%",
      changeType: "increase",
      icon: "Star",
      color: "success"
    }
  ];

  const mockConversations = [
    {
      id: 1,
      userName: "Michael Rodriguez",
      userType: "Student",
      userEmail: "michael.r@student.edu",
      priority: "high",
      language: "en",
      category: "academic",
      lastMessage: "I\'m having trouble accessing my course materials and the deadline is tomorrow. I\'ve tried multiple times but keep getting error messages.",
      messageCount: 12,
      waitTime: 45,
      timestamp: "2 hours ago",
      sessionDuration: "25 minutes",
      messages: [
        {
          sender: "user",
          content: "I\'m having trouble accessing my course materials and the deadline is tomorrow. I\'ve tried multiple times but keep getting error messages.",
          timestamp: "2:30 PM"
        },
        {
          sender: "bot",
          content: "I understand your concern about accessing course materials. Let me help you troubleshoot this issue. Can you tell me which specific course you're trying to access?",
          timestamp: "2:31 PM"
        },
        {
          sender: "user",
          content: "It\'s CS 301 - Advanced Algorithms. The assignment portal won\'t load.",
          timestamp: "2:32 PM"
        }
      ],
      internalNotes: [
        {
          author: "Admin Team",
          content: "Student reported similar issue yesterday. Might be related to server maintenance.",
          timestamp: "1 hour ago"
        }
      ]
    },
    {
      id: 2,
      userName: "Emma Chen",
      userType: "Faculty",
      userEmail: "emma.chen@faculty.edu",
      priority: "medium",
      language: "en",
      category: "technical",
      lastMessage: "The grading system is not syncing properly with my gradebook. Students are asking about their missing grades.",
      messageCount: 8,
      waitTime: 23,
      timestamp: "1 hour ago",
      sessionDuration: "15 minutes",
      messages: [
        {
          sender: "user",
          content: "The grading system is not syncing properly with my gradebook. Students are asking about their missing grades.",
          timestamp: "1:15 PM"
        },
        {
          sender: "bot",
          content: "I can help you with gradebook synchronization issues. This typically involves checking your course settings and sync preferences.",
          timestamp: "1:16 PM"
        }
      ],
      internalNotes: []
    },
    {
      id: 3,
      userName: "Ahmed Hassan",
      userType: "International Student",
      userEmail: "ahmed.hassan@student.edu",
      priority: "high",
      language: "ar",
      category: "administrative",
      lastMessage: "I need help with my visa documentation for the upcoming semester. The international office is closed and I'm worried about deadlines.",
      messageCount: 15,
      waitTime: 67,
      timestamp: "3 hours ago",
      sessionDuration: "35 minutes",
      messages: [
        {
          sender: "user",
          content: "I need help with my visa documentation for the upcoming semester. The international office is closed and I'm worried about deadlines.",
          timestamp: "11:30 AM"
        },
        {
          sender: "bot",
          content: "I understand your concern about visa documentation. This is an important matter that requires specialized assistance from our international student services.",
          timestamp: "11:31 AM"
        }
      ],
      internalNotes: [
        {
          author: "International Office",
          content: "Student has F-1 visa expiring next month. Needs immediate attention for renewal process.",
          timestamp: "2 hours ago"
        }
      ]
    },
    {
      id: 4,
      userName: "Lisa Thompson",
      userType: "Parent",
      userEmail: "lisa.thompson@email.com",
      priority: "low",
      language: "en",
      category: "financial",
      lastMessage: "I have questions about my daughter\'s tuition payment plan and available financial aid options for next semester.",
      messageCount: 6,
      waitTime: 12,
      timestamp: "30 minutes ago",
      sessionDuration: "10 minutes",
      messages: [
        {
          sender: "user",
          content: "I have questions about my daughter\'s tuition payment plan and available financial aid options for next semester.",
          timestamp: "2:00 PM"
        },
        {
          sender: "bot",
          content: "I\'d be happy to help you with information about tuition payment plans and financial aid. Let me connect you with our financial aid specialists.",
          timestamp: "2:01 PM"
        }
      ],
      internalNotes: []
    },
    {
      id: 5,
      userName: "Carlos Mendoza",
      userType: "Prospective Student",
      userEmail: "carlos.mendoza@email.com",
      priority: "medium",
      language: "es",
      category: "admissions",
      lastMessage: "Necesito información sobre los requisitos de admisión para estudiantes internacionales y las fechas límite para aplicar.",
      messageCount: 9,
      waitTime: 34,
      timestamp: "1.5 hours ago",
      sessionDuration: "20 minutes",
      messages: [
        {
          sender: "user",
          content: "Necesito información sobre los requisitos de admisión para estudiantes internacionales y las fechas límite para aplicar.",
          timestamp: "12:45 PM"
        },
        {
          sender: "bot",
          content: "Puedo ayudarte con información sobre admisiones para estudiantes internacionales. Te conectaré con nuestro equipo de admisiones especializado.",
          timestamp: "12:46 PM"
        }
      ],
      internalNotes: []
    }
  ];

  const mockAdminList = [
    { id: 1, name: "Sarah Johnson" },
    { id: 2, name: "David Kim" },
    { id: 3, name: "Maria Garcia" },
    { id: 4, name: "James Wilson" },
    { id: 5, name: "Priya Patel" }
  ];

  const mockAnalyticsData = {
    dailyConversations: [
      { day: 'Mon', conversations: 45 },
      { day: 'Tue', conversations: 52 },
      { day: 'Wed', conversations: 38 },
      { day: 'Thu', conversations: 61 },
      { day: 'Fri', conversations: 47 },
      { day: 'Sat', conversations: 23 },
      { day: 'Sun', conversations: 19 }
    ],
    responseTimes: [
      { hour: '9AM', avgTime: 2.1 },
      { hour: '10AM', avgTime: 1.8 },
      { hour: '11AM', avgTime: 2.4 },
      { hour: '12PM', avgTime: 3.2 },
      { hour: '1PM', avgTime: 2.9 },
      { hour: '2PM', avgTime: 2.3 },
      { hour: '3PM', avgTime: 1.9 }
    ],
    categories: [
      { name: 'Academic', value: 35 },
      { name: 'Technical', value: 25 },
      { name: 'Administrative', value: 20 },
      { name: 'Financial', value: 12 },
      { name: 'Other', value: 8 }
    ],
    topIssues: [
      { title: 'Course Access Problems', count: 23 },
      { title: 'Grading System Issues', count: 18 },
      { title: 'Payment Questions', count: 15 },
      { title: 'Visa Documentation', count: 12 },
      { title: 'Schedule Conflicts', count: 9 }
    ],
    avgResponseTime: '2.4m',
    resolutionRate: 94,
    satisfactionScore: 4.6,
    escalationRate: 12
  };

  // Load language preference on component mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('campusbot-language');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const handleLanguageChange = (languageCode) => {
    setCurrentLanguage(languageCode);
    localStorage.setItem('campusbot-language', languageCode);
  };

  const handleFilterChange = (filterKey, value) => {
    setFilters(prev => ({
      ...prev,
      [filterKey]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      priority: 'all',
      language: 'all',
      userType: 'all',
      category: 'all',
      sortBy: 'newest',
      search: ''
    });
  };

  const handleClaimConversation = (conversationId) => {
    console.log('Claiming conversation:', conversationId);
    // In a real app, this would update the conversation status
  };

  const handleAssignConversation = (conversationId, adminId) => {
    console.log('Assigning conversation:', conversationId, 'to admin:', adminId);
    // In a real app, this would assign the conversation to the selected admin
  };

  const handleViewConversation = (conversationId) => {
    const conversation = mockConversations?.find(conv => conv?.id === conversationId);
    setSelectedConversation(conversation);
    setIsModalOpen(true);
  };

  const handleBulkAssign = (adminId) => {
    console.log('Bulk assigning to admin:', adminId);
    // In a real app, this would assign selected conversations to the admin
  };

  const handlePriorityAdjust = (newPriority) => {
    console.log('Adjusting priority to:', newPriority);
    // In a real app, this would update the priority of selected conversations
  };

  const handleSendBroadcast = (message) => {
    console.log('Sending broadcast:', message);
    // In a real app, this would send a broadcast message to all active users
  };

  const handleAddNote = (conversationId, note) => {
    console.log('Adding note to conversation:', conversationId, note);
    // In a real app, this would add an internal note to the conversation
  };

  // Filter conversations based on current filters
  const filteredConversations = mockConversations?.filter(conversation => {
    if (filters?.priority !== 'all' && conversation?.priority !== filters?.priority) return false;
    if (filters?.language !== 'all' && conversation?.language !== filters?.language) return false;
    if (filters?.userType !== 'all' && conversation?.userType?.toLowerCase() !== filters?.userType) return false;
    if (filters?.category !== 'all' && conversation?.category !== filters?.category) return false;
    if (filters?.search && !conversation?.lastMessage?.toLowerCase()?.includes(filters?.search?.toLowerCase()) &&
        !conversation?.userName?.toLowerCase()?.includes(filters?.search?.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header 
        user={mockUser}
        onLanguageChange={handleLanguageChange}
        adminNotifications={3}
      />
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor and manage campus chatbot conversations and escalations
            </p>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {mockMetrics?.map((metric, index) => (
              <MetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                color={metric?.color}
              />
            ))}
          </div>

          {/* Filter Controls */}
          <FilterControls
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            totalCount={mockConversations?.length}
            filteredCount={filteredConversations?.length}
          />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Conversation Queue */}
            <div className="lg:col-span-2">
              <ConversationQueue
                conversations={filteredConversations}
                onClaimConversation={handleClaimConversation}
                onAssignConversation={handleAssignConversation}
                onViewConversation={handleViewConversation}
              />
            </div>

            {/* Right Column - Quick Actions */}
            <div className="space-y-6">
              <QuickActions
                onBulkAssign={handleBulkAssign}
                onPriorityAdjust={handlePriorityAdjust}
                onSendBroadcast={handleSendBroadcast}
                adminList={mockAdminList}
              />
            </div>
          </div>

          {/* Analytics Panel */}
          <div className="mt-8">
            <AnalyticsPanel analyticsData={mockAnalyticsData} />
          </div>
        </div>
      </main>
      {/* Conversation Modal */}
      <ConversationModal
        conversation={selectedConversation}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAssign={handleAssignConversation}
        onAddNote={handleAddNote}
        adminList={mockAdminList}
      />
    </div>
  );
};

export default AdminDashboard;