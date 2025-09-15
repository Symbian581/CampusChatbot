import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchBar = ({ 
  searchQuery, 
  onSearchChange, 
  onDateRangeChange, 
  onTopicFilter,
  suggestions = [],
  onVoiceSearch,
  isMobile = false 
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [isListening, setIsListening] = useState(false);
  
  const searchRef = useRef(null);
  const filtersRef = useRef(null);

  const topics = [
    'Academic', 'Administrative', 'Technical', 'General', 'Urgent', 'Resolved'
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setShowSuggestions(false);
      }
      if (filtersRef?.current && !filtersRef?.current?.contains(event?.target)) {
        setShowFilters(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchInput = (e) => {
    const value = e?.target?.value;
    onSearchChange(value);
    setShowSuggestions(value?.length > 0 && suggestions?.length > 0);
  };

  const handleSuggestionClick = (suggestion) => {
    onSearchChange(suggestion);
    setShowSuggestions(false);
  };

  const handleDateRangeSubmit = () => {
    onDateRangeChange(dateRange);
    setShowFilters(false);
  };

  const handleTopicToggle = (topic) => {
    const updated = selectedTopics?.includes(topic)
      ? selectedTopics?.filter(t => t !== topic)
      : [...selectedTopics, topic];
    setSelectedTopics(updated);
    onTopicFilter(updated);
  };

  const handleVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const transcript = event?.results?.[0]?.[0]?.transcript;
        onSearchChange(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition?.start();
    } else {
      onVoiceSearch && onVoiceSearch();
    }
  };

  const clearFilters = () => {
    setDateRange({ start: '', end: '' });
    setSelectedTopics([]);
    onDateRangeChange({ start: '', end: '' });
    onTopicFilter([]);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6 shadow-conversation">
      <div className="flex flex-col space-y-4">
        {/* Search Input */}
        <div className="relative" ref={searchRef}>
          <div className="relative">
            <Input
              type="search"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={handleSearchInput}
              className="pl-10 pr-20"
            />
            <Icon 
              name="Search" 
              size={18} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
              {('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleVoiceSearch}
                  disabled={isListening}
                  iconName={isListening ? "Loader" : "Mic"}
                  iconSize={16}
                  className={isListening ? "animate-pulse" : ""}
                />
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                iconName="Filter"
                iconSize={16}
                className={showFilters ? "text-primary" : ""}
              />
            </div>
          </div>

          {/* Search Suggestions */}
          {showSuggestions && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-md shadow-floating z-50">
              <div className="py-1">
                {suggestions?.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-muted transition-smooth"
                  >
                    <Icon name="Search" size={14} className="inline mr-2 text-muted-foreground" />
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div ref={filtersRef} className="border-t border-border pt-4">
            <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'}`}>
              {/* Date Range */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Date Range
                </label>
                <div className="flex space-x-2">
                  <Input
                    type="date"
                    value={dateRange?.start}
                    onChange={(e) => setDateRange(prev => ({ ...prev, start: e?.target?.value }))}
                    className="text-sm"
                  />
                  <Input
                    type="date"
                    value={dateRange?.end}
                    onChange={(e) => setDateRange(prev => ({ ...prev, end: e?.target?.value }))}
                    className="text-sm"
                  />
                </div>
              </div>

              {/* Topic Filters */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Topics
                </label>
                <div className="flex flex-wrap gap-2">
                  {topics?.map((topic) => (
                    <button
                      key={topic}
                      onClick={() => handleTopicToggle(topic)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-smooth ${
                        selectedTopics?.includes(topic)
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Filter Actions */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                iconName="X"
                iconSize={14}
              >
                Clear Filters
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleDateRangeSubmit}
                iconName="Check"
                iconSize={14}
              >
                Apply Filters
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;