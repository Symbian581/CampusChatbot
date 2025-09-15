import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StatisticsPanel = ({ 
  statistics, 
  onQuickFilter, 
  activeFilter,
  isMobile = false 
}) => {
  const quickFilters = [
    { key: 'today', label: 'Today', icon: 'Calendar', count: statistics?.today },
    { key: 'week', label: 'This Week', icon: 'CalendarDays', count: statistics?.thisWeek },
    { key: 'month', label: 'This Month', icon: 'CalendarRange', count: statistics?.thisMonth },
    { key: 'escalated', label: 'Escalated', icon: 'AlertTriangle', count: statistics?.escalated },
    { key: 'unrated', label: 'Unrated', icon: 'Star', count: statistics?.unrated }
  ];

  const conversationTypes = [
    { type: 'Academic', count: statistics?.academic, color: 'bg-blue-500' },
    { type: 'Administrative', count: statistics?.administrative, color: 'bg-green-500' },
    { type: 'Technical', count: statistics?.technical, color: 'bg-purple-500' },
    { type: 'General', count: statistics?.general, color: 'bg-gray-500' }
  ];

  if (isMobile) {
    return (
      <div className="bg-card border border-border rounded-lg p-4 mb-4 shadow-conversation">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center">
          <Icon name="BarChart3" size={16} className="mr-2" />
          Quick Filters
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {quickFilters?.map((filter) => (
            <Button
              key={filter?.key}
              variant={activeFilter === filter?.key ? "default" : "outline"}
              size="sm"
              onClick={() => onQuickFilter(filter?.key)}
              className="justify-between"
            >
              <div className="flex items-center space-x-2">
                <Icon name={filter?.icon} size={14} />
                <span className="text-xs">{filter?.label}</span>
              </div>
              <span className="text-xs font-medium">{filter?.count}</span>
            </Button>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <h4 className="text-xs font-medium text-muted-foreground mb-2">
            Conversation Types
          </h4>
          <div className="space-y-2">
            {conversationTypes?.map((type) => (
              <div key={type?.type} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${type?.color}`}></div>
                  <span className="text-xs text-foreground">{type?.type}</span>
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  {type?.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-conversation">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
        <Icon name="BarChart3" size={20} className="mr-2" />
        Statistics & Filters
      </h3>
      {/* Overall Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-3 bg-muted rounded-lg">
          <div className="text-2xl font-bold text-foreground">
            {statistics?.total}
          </div>
          <div className="text-sm text-muted-foreground">
            Total Conversations
          </div>
        </div>
        <div className="text-center p-3 bg-muted rounded-lg">
          <div className="text-2xl font-bold text-primary">
            {statistics?.averageRating?.toFixed(1)}
          </div>
          <div className="text-sm text-muted-foreground">
            Average Rating
          </div>
        </div>
      </div>
      {/* Quick Filters */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-foreground mb-3">
          Quick Filters
        </h4>
        <div className="space-y-2">
          {quickFilters?.map((filter) => (
            <Button
              key={filter?.key}
              variant={activeFilter === filter?.key ? "default" : "ghost"}
              size="sm"
              onClick={() => onQuickFilter(filter?.key)}
              className="w-full justify-between"
            >
              <div className="flex items-center space-x-2">
                <Icon name={filter?.icon} size={16} />
                <span>{filter?.label}</span>
              </div>
              <span className="font-medium">{filter?.count}</span>
            </Button>
          ))}
        </div>
      </div>
      {/* Conversation Types */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-foreground mb-3">
          Conversation Types
        </h4>
        <div className="space-y-3">
          {conversationTypes?.map((type) => (
            <div key={type?.type} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${type?.color}`}></div>
                <span className="text-sm text-foreground">{type?.type}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-muted-foreground">
                  {type?.count}
                </span>
                <div className="w-16 bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${type?.color}`}
                    style={{ width: `${(type?.count / statistics?.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Language Distribution */}
      <div>
        <h4 className="text-sm font-medium text-foreground mb-3">
          Languages Used
        </h4>
        <div className="space-y-2">
          {statistics?.languages?.map((lang) => (
            <div key={lang?.code} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm">{lang?.flag}</span>
                <span className="text-sm text-foreground">{lang?.name}</span>
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                {lang?.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatisticsPanel;