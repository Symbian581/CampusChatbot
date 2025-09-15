import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DemoCredentials = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const credentials = [
    {
      role: 'Student',
      email: 'student@university.edu',
      password: 'student123',
      description: 'Access student services and academic support',
      icon: 'User'
    },
    {
      role: 'Faculty',
      email: 'faculty@university.edu',
      password: 'faculty123',
      description: 'Faculty portal with enhanced features',
      icon: 'UserCheck'
    },
    {
      role: 'Admin',
      email: 'admin@university.edu',
      password: 'admin123',
      description: 'Administrative dashboard and management tools',
      icon: 'Shield'
    }
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard?.writeText(text)?.then(() => {
      // In a real app, you might show a toast notification
    });
  };

  return (
    <div className="mt-6">
      <Button
        variant="ghost"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full justify-between"
        iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
        iconPosition="right"
      >
        Demo Credentials
      </Button>
      {isExpanded && (
        <div className="mt-4 space-y-3 p-4 bg-muted/50 rounded-lg border border-border">
          <p className="text-xs text-muted-foreground text-center mb-4">
            Use these credentials to explore different user roles
          </p>
          
          {credentials?.map((cred, index) => (
            <div key={index} className="p-3 bg-card rounded-lg border border-border">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={cred?.icon} size={16} className="text-primary" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-foreground">{cred?.role}</h4>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-2">{cred?.description}</p>
                  
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Email:</span>
                      <button
                        onClick={() => copyToClipboard(cred?.email)}
                        className="text-xs text-foreground font-mono hover:text-primary transition-smooth"
                      >
                        {cred?.email}
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Password:</span>
                      <button
                        onClick={() => copyToClipboard(cred?.password)}
                        className="text-xs text-foreground font-mono hover:text-primary transition-smooth"
                      >
                        {cred?.password}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          <div className="text-center pt-2">
            <p className="text-xs text-muted-foreground">
              Click on credentials to copy them
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DemoCredentials;