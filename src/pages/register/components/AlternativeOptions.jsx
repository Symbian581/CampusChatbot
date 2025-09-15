import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const AlternativeOptions = () => {
  const navigate = useNavigate();

  const handleGuestChat = () => {
    navigate('/main-chat-interface', { state: { guestMode: true } });
  };

  const handleLoginRedirect = () => {
    navigate('/login');
  };

  return (
    <div className="space-y-6">
      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-background text-muted-foreground">Or continue with</span>
        </div>
      </div>
      {/* Guest Chat Option */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
            <Icon name="MessageCircle" size={24} className="text-accent" />
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-foreground">Try Guest Chat</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Start chatting immediately without creating an account. Perfect for quick questions and exploring our services.
            </p>
          </div>
          
          <div className="space-y-2">
            <Button
              variant="outline"
              size="lg"
              fullWidth
              onClick={handleGuestChat}
              iconName="ArrowRight"
              iconPosition="right"
            >
              Continue as Guest
            </Button>
            
            <p className="text-xs text-muted-foreground">
              Note: Guest conversations are not saved and have limited features
            </p>
          </div>
        </div>
      </div>
      {/* Login Redirect */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Already have an account?{' '}
          <button
            onClick={handleLoginRedirect}
            className="text-primary hover:underline font-medium"
          >
            Sign in here
          </button>
        </p>
      </div>
      {/* Features Preview */}
      <div className="bg-muted/30 rounded-lg p-6">
        <h4 className="text-sm font-semibold text-foreground mb-4">What you'll get with an account:</h4>
        
        <div className="space-y-3">
          {[
            { icon: 'History', text: 'Save and access your conversation history' },
            { icon: 'Bell', text: 'Get notifications for important updates' },
            { icon: 'Settings', text: 'Customize your chat preferences' },
            { icon: 'Users', text: 'Connect with campus administrators when needed' },
            { icon: 'Globe', text: 'Multi-language support for international students' }
          ]?.map((feature, index) => (
            <div key={index} className="flex items-center space-x-3">
              <Icon name={feature?.icon} size={16} className="text-primary flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{feature?.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlternativeOptions;