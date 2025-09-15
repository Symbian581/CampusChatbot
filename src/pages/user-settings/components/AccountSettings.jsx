import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AccountSettings = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState('');
  const [currentEmail, setCurrentEmail] = useState('student@university.edu');
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [showDeleteForm, setShowDeleteForm] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState('');
  const [errors, setErrors] = useState({});

  const validatePassword = (password) => {
    const minLength = password?.length >= 8;
    const hasUpper = /[A-Z]/?.test(password);
    const hasLower = /[a-z]/?.test(password);
    const hasNumber = /\d/?.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/?.test(password);
    
    return minLength && hasUpper && hasLower && hasNumber && hasSpecial;
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex?.test(email);
  };

  const handlePasswordChange = () => {
    const newErrors = {};

    if (!currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }

    if (!newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (!validatePassword(newPassword)) {
      newErrors.newPassword = 'Password must be at least 8 characters with uppercase, lowercase, number, and special character';
    }

    if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors)?.length === 0) {
      // Mock password change
      alert('Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setShowPasswordForm(false);
    }
  };

  const handleEmailChange = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email address is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors)?.length === 0) {
      // Mock email change
      setCurrentEmail(email);
      alert('Email updated successfully! Please check your new email for verification.');
      setEmail('');
      setShowEmailForm(false);
    }
  };

  const handleAccountDeletion = () => {
    if (deleteConfirmation !== 'DELETE MY ACCOUNT') {
      setErrors({ deleteConfirmation: 'Please type "DELETE MY ACCOUNT" to confirm' });
      return;
    }

    if (window.confirm('Are you absolutely sure? This action cannot be undone and all your data will be permanently deleted.')) {
      // Mock account deletion
      localStorage.clear();
      alert('Account deleted successfully. You will be redirected to the login page.');
      window.location.href = '/login';
    }
  };

  useEffect(() => {
    // Load current user data
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      const user = JSON.parse(userData);
      setCurrentEmail(user?.email || 'student@university.edu');
    }
  }, []);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="User" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Account Management</h3>
          <p className="text-sm text-muted-foreground">Manage your account security and information</p>
        </div>
      </div>
      <div className="space-y-6">
        {/* Current Email Display */}
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Current Email</p>
              <p className="text-sm text-muted-foreground">{currentEmail}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowEmailForm(!showEmailForm)}
              iconName="Edit"
              iconPosition="left"
            >
              Change Email
            </Button>
          </div>
        </div>

        {/* Email Change Form */}
        {showEmailForm && (
          <div className="bg-background border border-border rounded-lg p-4">
            <h4 className="text-sm font-medium text-foreground mb-4">Change Email Address</h4>
            <div className="space-y-4">
              <Input
                label="New Email Address"
                type="email"
                placeholder="Enter new email address"
                value={email}
                onChange={(e) => setEmail(e?.target?.value)}
                error={errors?.email}
                required
              />
              <div className="flex space-x-3">
                <Button
                  variant="default"
                  onClick={handleEmailChange}
                  iconName="Save"
                  iconPosition="left"
                >
                  Update Email
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowEmailForm(false);
                    setEmail('');
                    setErrors({});
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Password Change Section */}
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Password</p>
              <p className="text-sm text-muted-foreground">Last changed 30 days ago</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowPasswordForm(!showPasswordForm)}
              iconName="Lock"
              iconPosition="left"
            >
              Change Password
            </Button>
          </div>
        </div>

        {/* Password Change Form */}
        {showPasswordForm && (
          <div className="bg-background border border-border rounded-lg p-4">
            <h4 className="text-sm font-medium text-foreground mb-4">Change Password</h4>
            <div className="space-y-4">
              <Input
                label="Current Password"
                type="password"
                placeholder="Enter current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e?.target?.value)}
                error={errors?.currentPassword}
                required
              />
              <Input
                label="New Password"
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e?.target?.value)}
                error={errors?.newPassword}
                description="Must be at least 8 characters with uppercase, lowercase, number, and special character"
                required
              />
              <Input
                label="Confirm New Password"
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e?.target?.value)}
                error={errors?.confirmPassword}
                required
              />
              <div className="flex space-x-3">
                <Button
                  variant="default"
                  onClick={handlePasswordChange}
                  iconName="Save"
                  iconPosition="left"
                >
                  Update Password
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowPasswordForm(false);
                    setCurrentPassword('');
                    setNewPassword('');
                    setConfirmPassword('');
                    setErrors({});
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Account Deletion Section */}
        <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="AlertTriangle" size={20} className="text-destructive mt-0.5" />
            <div className="flex-1">
              <h4 className="text-sm font-medium text-destructive mb-2">Danger Zone</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Once you delete your account, there is no going back. Please be certain.
              </p>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setShowDeleteForm(!showDeleteForm)}
                iconName="Trash2"
                iconPosition="left"
              >
                Delete Account
              </Button>
            </div>
          </div>
        </div>

        {/* Account Deletion Form */}
        {showDeleteForm && (
          <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4">
            <h4 className="text-sm font-medium text-destructive mb-4">Confirm Account Deletion</h4>
            <div className="space-y-4">
              <div className="bg-background rounded-lg p-3">
                <p className="text-sm text-foreground mb-2">This will permanently delete:</p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• All your conversation history</li>
                  <li>• Your account settings and preferences</li>
                  <li>• Any saved data and exports</li>
                  <li>• Your profile and authentication data</li>
                </ul>
              </div>
              <Input
                label="Type 'DELETE MY ACCOUNT' to confirm"
                type="text"
                placeholder="DELETE MY ACCOUNT"
                value={deleteConfirmation}
                onChange={(e) => setDeleteConfirmation(e?.target?.value)}
                error={errors?.deleteConfirmation}
                required
              />
              <div className="flex space-x-3">
                <Button
                  variant="destructive"
                  onClick={handleAccountDeletion}
                  iconName="Trash2"
                  iconPosition="left"
                  disabled={deleteConfirmation !== 'DELETE MY ACCOUNT'}
                >
                  Permanently Delete Account
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowDeleteForm(false);
                    setDeleteConfirmation('');
                    setErrors({});
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountSettings;