import React from 'react';
import Icon from '../../../components/AppIcon';

const ComplianceInfo = () => {
  const complianceItems = [
    {
      icon: 'Shield',
      title: 'FERPA Compliant',
      description: 'Your educational records are protected under the Family Educational Rights and Privacy Act'
    },
    {
      icon: 'Lock',
      title: 'Data Security',
      description: 'All personal information is encrypted and stored securely using industry-standard protocols'
    },
    {
      icon: 'Eye',
      title: 'Privacy First',
      description: 'We never share your personal information with third parties without your explicit consent'
    },
    {
      icon: 'FileText',
      title: 'Transparent Policies',
      description: 'Clear terms of service and privacy policies that respect your rights as a student'
    }
  ];

  return (
    <div className="bg-muted/50 rounded-lg p-6 space-y-4">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="ShieldCheck" size={20} className="text-success" />
        <h3 className="text-lg font-semibold text-foreground">Your Privacy & Security</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {complianceItems?.map((item, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name={item?.icon} size={16} className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-foreground">{item?.title}</h4>
              <p className="text-xs text-muted-foreground mt-1">{item?.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          By creating an account, you acknowledge that you have read and understood our{' '}
          <button className="text-primary hover:underline">Terms of Service</button> and{' '}
          <button className="text-primary hover:underline">Privacy Policy</button>.
        </p>
      </div>
    </div>
  );
};

export default ComplianceInfo;