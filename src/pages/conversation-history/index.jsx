import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ConversationCard from './components/ConversationCard';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';
import BulkActions from './components/BulkActions';
import StatisticsPanel from './components/StatisticsPanel';
import Pagination from './components/Pagination';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const ConversationHistory = () => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  
  // Search and filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('timestamp');
  const [sortOrder, setSortOrder] = useState('desc');
  const [viewMode, setViewMode] = useState('list');
  const [selectedConversations, setSelectedConversations] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(20);

  // Mock data
  const mockConversations = [
    {
      id: 1,
      title: "Course Registration Help",
      preview: "I need help with registering for advanced mathematics courses for the spring semester. The system shows an error when I try to enroll.",
      timestamp: new Date('2025-01-12T14:30:00'),
      language: 'en',
      messageCount: 12,
      rating: 5,
      escalated: false,
      tags: [
        { name: 'Registration', category: 'administrative' },
        { name: 'Mathematics', category: 'academic' }
      ]
    },
    {
      id: 2,
      title: "Library Access Issues",
      preview: "Unable to access digital library resources from off-campus. Getting authentication errors when trying to log in through VPN.",
      timestamp: new Date('2025-01-11T09:15:00'),
      language: 'en',
      messageCount: 8,
      rating: 4,
      escalated: true,
      tags: [
        { name: 'Library', category: 'technical' },
        { name: 'VPN', category: 'technical' }
      ]
    },
    {
      id: 3,
      title: "Ayuda con Beca Estudiantil",
      preview: "Necesito información sobre los requisitos para solicitar una beca de mérito académico. ¿Cuáles son los documentos necesarios?",
      timestamp: new Date('2025-01-10T16:45:00'),
      language: 'es',
      messageCount: 15,
      rating: 5,
      escalated: false,
      tags: [
        { name: 'Scholarships', category: 'administrative' },
        { name: 'Financial Aid', category: 'administrative' }
      ]
    },
    {
      id: 4,
      title: "Dormitory Room Assignment",
      preview: "I submitted my housing application but haven\'t received confirmation. When will room assignments be announced for the fall semester?",
      timestamp: new Date('2025-01-09T11:20:00'),
      language: 'en',
      messageCount: 6,
      rating: 3,
      escalated: false,
      tags: [
        { name: 'Housing', category: 'administrative' },
        { name: 'Dormitory', category: 'general' }
      ]
    },
    {
      id: 5,
      title: "Problème d\'Inscription",
      preview: "Je n\'arrive pas à m\'inscrire aux cours de français avancé. Le système indique que les prérequis ne sont pas remplis.",
      timestamp: new Date('2025-01-08T13:10:00'),
      language: 'fr',
      messageCount: 10,
      rating: 4,
      escalated: true,
      tags: [
        { name: 'Enrollment', category: 'academic' },
        { name: 'Prerequisites', category: 'academic' }
      ]
    },
    {
      id: 6,
      title: "Graduation Requirements Check",
      preview: "Can you help me verify if I've completed all requirements for my Computer Science degree? I want to make sure I can graduate this spring.",
      timestamp: new Date('2025-01-07T10:30:00'),
      language: 'en',
      messageCount: 18,
      rating: 5,
      escalated: false,
      tags: [
        { name: 'Graduation', category: 'academic' },
        { name: 'Computer Science', category: 'academic' }
      ]
    },
    {
      id: 7,
      title: "Campus WiFi Connection Problems",
      preview: "The WiFi in the engineering building keeps disconnecting. This is affecting my ability to attend online lectures and submit assignments.",
      timestamp: new Date('2025-01-06T15:45:00'),
      language: 'en',
      messageCount: 7,
      rating: 2,
      escalated: true,
      tags: [
        { name: 'WiFi', category: 'technical' },
        { name: 'Engineering Building', category: 'technical' }
      ]
    },
    {
      id: 8,
      title: "学费支付问题",
      preview: "我想了解国际学生的学费支付方式。可以使用银行转账吗？需要什么手续费？",
      timestamp: new Date('2025-01-05T08:20:00'),
      language: 'zh',
      messageCount: 9,
      rating: 4,
      escalated: false,
      tags: [
        { name: 'Tuition', category: 'administrative' },
        { name: 'International Students', category: 'general' }
      ]
    }
  ];

  const mockSuggestions = [
    "course registration",
    "library access",
    "scholarship application",
    "dormitory assignment",
    "graduation requirements",
    "wifi problems",
    "tuition payment"
  ];

  const mockStatistics = {
    total: 156,
    today: 3,
    thisWeek: 12,
    thisMonth: 45,
    escalated: 8,
    unrated: 15,
    averageRating: 4.2,
    academic: 67,
    administrative: 52,
    technical: 23,
    general: 14,
    languages: [
      { code: 'en', name: 'English', flag: '🇺🇸', count: 98 },
      { code: 'es', name: 'Spanish', flag: '🇪🇸', count: 28 },
      { code: 'fr', name: 'French', flag: '🇫🇷', count: 15 },
      { code: 'zh', name: 'Chinese', flag: '🇨🇳', count: 12 },
      { code: 'ar', name: 'Arabic', flag: '🇸🇦', count: 3 }
    ]
  };

  // Mock user data
  const mockUser = {
    name: "Sarah Johnson",
    email: "sarah.johnson@university.edu",
    role: "student"
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Load language preference from localStorage
    const savedLanguage = localStorage.getItem('campusbot-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  // Filter and sort conversations
  const getFilteredConversations = () => {
    let filtered = [...mockConversations];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered?.filter(conv => 
        conv?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        conv?.preview?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        conv?.tags?.some(tag => tag?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
      );
    }

    // Apply quick filters
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    switch (activeFilter) {
      case 'today':
        filtered = filtered?.filter(conv => conv?.timestamp >= today);
        break;
      case 'week':
        filtered = filtered?.filter(conv => conv?.timestamp >= weekAgo);
        break;
      case 'month':
        filtered = filtered?.filter(conv => conv?.timestamp >= monthAgo);
        break;
      case 'escalated':
        filtered = filtered?.filter(conv => conv?.escalated);
        break;
      case 'unrated':
        filtered = filtered?.filter(conv => conv?.rating === 0);
        break;
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'timestamp':
          aValue = a?.timestamp;
          bValue = b?.timestamp;
          break;
        case 'rating':
          aValue = a?.rating;
          bValue = b?.rating;
          break;
        case 'messageCount':
          aValue = a?.messageCount;
          bValue = b?.messageCount;
          break;
        case 'relevance':
          // Simple relevance based on search query match
          aValue = searchQuery ? 
            (a?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ? 1 : 0) : 0;
          bValue = searchQuery ? 
            (b?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ? 1 : 0) : 0;
          break;
        default:
          return 0;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  };

  const filteredConversations = getFilteredConversations();
  const totalPages = Math.ceil(filteredConversations?.length / itemsPerPage);
  const paginatedConversations = filteredConversations?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Event handlers
  const handleLanguageChange = (languageCode) => {
    setCurrentLanguage(languageCode);
    localStorage.setItem('campusbot-language', languageCode);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleSortChange = (newSortBy, newSortOrder) => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
  };

  const handleConversationSelect = (id, isSelected) => {
    if (isSelected) {
      setSelectedConversations([...selectedConversations, id]);
    } else {
      setSelectedConversations(selectedConversations?.filter(convId => convId !== id));
    }
  };

  const handleSelectAll = () => {
    setSelectedConversations(paginatedConversations?.map(conv => conv?.id));
  };

  const handleDeselectAll = () => {
    setSelectedConversations([]);
  };

  const handleQuickFilter = (filter) => {
    setActiveFilter(filter === activeFilter ? 'all' : filter);
    setCurrentPage(1);
  };

  const handleViewConversation = (id) => {
    navigate(`/main-chat-interface?conversation=${id}`);
  };

  const handleExportConversation = (id) => {
    console.log('Exporting conversation:', id);
    // Mock export functionality
  };

  const handleArchiveConversation = (id) => {
    console.log('Archiving conversation:', id);
    // Mock archive functionality
  };

  const handleShareConversation = (id) => {
    console.log('Sharing conversation:', id);
    // Mock share functionality
  };

  const handleBulkExport = () => {
    console.log('Bulk exporting conversations:', selectedConversations);
    setSelectedConversations([]);
  };

  const handleBulkArchive = () => {
    console.log('Bulk archiving conversations:', selectedConversations);
    setSelectedConversations([]);
  };

  const handleBulkDelete = () => {
    console.log('Bulk deleting conversations:', selectedConversations);
    setSelectedConversations([]);
  };

  const handleStartNewChat = () => {
    navigate('/main-chat-interface');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        user={mockUser}
        onLanguageChange={handleLanguageChange}
        adminNotifications={0}
      />
      <div className={`${isMobile ? 'pt-16 pb-20' : 'pt-16'} px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Conversation History
              </h1>
              <p className="text-muted-foreground mt-1">
                Browse and manage your past conversations
              </p>
            </div>
            <Button
              onClick={handleStartNewChat}
              iconName="Plus"
              iconSize={16}
              className={isMobile ? 'fixed bottom-24 right-4 z-30 rounded-full w-14 h-14' : ''}
            >
              {!isMobile && 'New Chat'}
            </Button>
          </div>

          <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-4'}`}>
            {/* Statistics Panel - Desktop Sidebar */}
            {!isMobile && (
              <div className="lg:col-span-1">
                <StatisticsPanel
                  statistics={mockStatistics}
                  onQuickFilter={handleQuickFilter}
                  activeFilter={activeFilter}
                  isMobile={isMobile}
                />
              </div>
            )}

            {/* Main Content */}
            <div className={`${isMobile ? 'col-span-1' : 'lg:col-span-3'}`}>
              {/* Mobile Statistics Panel */}
              {isMobile && (
                <StatisticsPanel
                  statistics={mockStatistics}
                  onQuickFilter={handleQuickFilter}
                  activeFilter={activeFilter}
                  isMobile={isMobile}
                />
              )}

              {/* Search Bar */}
              <SearchBar
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
                onDateRangeChange={(range) => console.log('Date range:', range)}
                onTopicFilter={(topics) => console.log('Topic filter:', topics)}
                suggestions={mockSuggestions}
                onVoiceSearch={() => console.log('Voice search activated')}
                isMobile={isMobile}
              />

              {/* Sort Controls */}
              <SortControls
                sortBy={sortBy}
                sortOrder={sortOrder}
                onSortChange={handleSortChange}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                isMobile={isMobile}
              />

              {/* Bulk Actions */}
              <BulkActions
                selectedCount={selectedConversations?.length}
                totalCount={paginatedConversations?.length}
                onSelectAll={handleSelectAll}
                onDeselectAll={handleDeselectAll}
                onBulkExport={handleBulkExport}
                onBulkArchive={handleBulkArchive}
                onBulkDelete={handleBulkDelete}
                isMobile={isMobile}
              />

              {/* Conversations List */}
              <div className="space-y-4 mb-6">
                {paginatedConversations?.length === 0 ? (
                  <div className="text-center py-12">
                    <Icon name="MessageCircle" size={48} className="mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">
                      No conversations found
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {searchQuery ? 'Try adjusting your search terms' : 'Start a new conversation to see it here'}
                    </p>
                    <Button onClick={handleStartNewChat} iconName="Plus" iconSize={16}>
                      Start New Chat
                    </Button>
                  </div>
                ) : (
                  paginatedConversations?.map((conversation) => (
                    <ConversationCard
                      key={conversation?.id}
                      conversation={conversation}
                      isSelected={selectedConversations?.includes(conversation?.id)}
                      onSelect={handleConversationSelect}
                      onView={handleViewConversation}
                      onExport={handleExportConversation}
                      onArchive={handleArchiveConversation}
                      onShare={handleShareConversation}
                      isMobile={isMobile}
                    />
                  ))
                )}
              </div>

              {/* Pagination */}
              {filteredConversations?.length > 0 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  totalItems={filteredConversations?.length}
                  itemsPerPage={itemsPerPage}
                  onPageChange={setCurrentPage}
                  onItemsPerPageChange={(newItemsPerPage) => {
                    setItemsPerPage(newItemsPerPage);
                    setCurrentPage(1);
                  }}
                  isMobile={isMobile}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversationHistory;