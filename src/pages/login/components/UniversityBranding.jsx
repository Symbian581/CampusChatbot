import React from 'react';
import Icon from '../../../components/AppIcon';

const UniversityBranding = () => {
  return (
    <div className="text-center mb-8">
      {/* University Logo */}
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-floating">
          <Icon name="GraduationCap" size={32} color="white" />
        </div>
      </div>

      {/* University Name and Tagline */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-foreground">
          CampusBot
        </h1>
        <p className="text-sm text-muted-foreground">
          University Academic Support System
        </p>
        <p className="text-xs text-muted-foreground">
          Your 24/7 Campus Assistant
        </p>
      </div>

      {/* Welcome Message */}
      <div className="mt-6 p-4 bg-primary/5 border border-primary/10 rounded-lg">
        <p className="text-sm text-foreground">
          Welcome to your intelligent campus companion. Get instant answers to academic questions, 
          campus services, and administrative support.
        </p>
      </div>
    </div>
  );
};

export default UniversityBranding;