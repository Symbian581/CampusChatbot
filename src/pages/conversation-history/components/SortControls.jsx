import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SortControls = ({ 
  sortBy, 
  sortOrder, 
  onSortChange, 
  viewMode, 
  onViewModeChange,
  isMobile = false 
}) => {
  const sortOptions = [
    { value: 'timestamp', label: 'Date', icon: 'Calendar' },
    { value: 'relevance', label: 'Relevance', icon: 'Target' },
    { value: 'rating', label: 'Rating', icon: 'Star' },
    { value: 'messageCount', label: 'Messages', icon: 'MessageCircle' }
  ];

  const viewModes = [
    { value: 'list', icon: 'List' },
    { value: 'grid', icon: 'Grid3X3' }
  ];

  const handleSortChange = (newSortBy) => {
    if (sortBy === newSortBy) {
      // Toggle order if same sort field
      onSortChange(sortBy, sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      // Default to desc for new sort field
      onSortChange(newSortBy, 'desc');
    }
  };

  if (isMobile) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 mb-4 shadow-conversation">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="ArrowUpDown" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Sort by:</span>
          </div>
          <div className="flex items-center space-x-1">
            {sortOptions?.map((option) => (
              <Button
                key={option?.value}
                variant={sortBy === option?.value ? "default" : "ghost"}
                size="sm"
                onClick={() => handleSortChange(option?.value)}
                iconName={option?.icon}
                iconSize={14}
                className="text-xs"
              >
                {option?.label}
                {sortBy === option?.value && (
                  <Icon 
                    name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                    size={12} 
                    className="ml-1" 
                  />
                )}
              </Button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6 shadow-conversation">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Icon name="ArrowUpDown" size={18} className="text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Sort by:</span>
          </div>
          
          <div className="flex items-center space-x-1">
            {sortOptions?.map((option) => (
              <Button
                key={option?.value}
                variant={sortBy === option?.value ? "default" : "ghost"}
                size="sm"
                onClick={() => handleSortChange(option?.value)}
                iconName={option?.icon}
                iconSize={16}
              >
                {option?.label}
                {sortBy === option?.value && (
                  <Icon 
                    name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                    size={14} 
                    className="ml-1" 
                  />
                )}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-foreground">View:</span>
          <div className="flex items-center border border-border rounded-md">
            {viewModes?.map((mode) => (
              <Button
                key={mode?.value}
                variant={viewMode === mode?.value ? "default" : "ghost"}
                size="sm"
                onClick={() => onViewModeChange(mode?.value)}
                iconName={mode?.icon}
                iconSize={16}
                className="rounded-none first:rounded-l-md last:rounded-r-md border-0"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SortControls;