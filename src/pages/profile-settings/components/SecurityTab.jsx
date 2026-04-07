import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const SecurityTab = () => {
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [backupCodes, setBackupCodes] = useState([]);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isEnabling2FA, setIsEnabling2FA] = useState(false);

  const [loginSessions] = useState([
    {
      id: 1,
      device: 'Chrome on Windows',
      location: 'New York, NY',
      ipAddress: '192.168.1.100',
      lastActive: '2024-07-23T07:00:00Z',
      isCurrent: true
    },
    {
      id: 2,
      device: 'Safari on iPhone',
      location: 'New York, NY',
      ipAddress: '192.168.1.101',
      lastActive: '2024-07-22T15:30:00Z',
      isCurrent: false
    },
    {
      id: 3,
      device: 'Firefox on MacOS',
      location: 'Brooklyn, NY',
      ipAddress: '192.168.1.102',
      lastActive: '2024-07-21T09:15:00Z',
      isCurrent: false
    }
  ]);

  const [securitySettings, setSecuritySettings] = useState({
    emailNotifications: true,
    loginAlerts: true,
    passwordExpiry: false,
    sessionTimeout: true
  });

  const handlePasswordChange = (field, value) => {
    setPasswordForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleChangePassword = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    setIsChangingPassword(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsChangingPassword(false);
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleEnable2FA = async () => {
    setIsEnabling2FA(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Generate mock backup codes
    const codes = Array.from({ length: 8 }, () => 
      Math.random().toString(36).substring(2, 8).toUpperCase()
    );
    
    setBackupCodes(codes);
    setTwoFactorEnabled(true);
    setShowQRCode(false);
    setIsEnabling2FA(false);
  };

  const handleDisable2FA = async () => {
    setIsEnabling2FA(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setTwoFactorEnabled(false);
    setBackupCodes([]);
    setIsEnabling2FA(false);
  };

  const handleRevokeSession = async (sessionId) => {
    // Handle session revocation
    console.log('Revoking session:', sessionId);
  };

  const handleSecuritySettingChange = (setting, value) => {
    setSecuritySettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const getPasswordStrength = (password) => {
    if (password.length === 0) return { strength: 0, label: '', color: '' };
    if (password.length < 6) return { strength: 1, label: 'Weak', color: 'text-error' };
    if (password.length < 10) return { strength: 2, label: 'Fair', color: 'text-warning' };
    if (password.length < 12) return { strength: 3, label: 'Good', color: 'text-success' };
    return { strength: 4, label: 'Strong', color: 'text-success' };
  };

  const passwordStrength = getPasswordStrength(passwordForm.newPassword);

  return (
    <div className="space-y-8">
      {/* Change Password */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Change Password</h3>
        <div className="space-y-4 max-w-md">
          <Input
            label="Current Password"
            type="password"
            value={passwordForm.currentPassword}
            onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
            required
          />
          <div>
            <Input
              label="New Password"
              type="password"
              value={passwordForm.newPassword}
              onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
              required
            />
            {passwordForm.newPassword && (
              <div className="mt-2">
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        passwordStrength.strength === 1 ? 'bg-error w-1/4' :
                        passwordStrength.strength === 2 ? 'bg-warning w-2/4' :
                        passwordStrength.strength === 3 ? 'bg-success w-3/4' :
                        passwordStrength.strength === 4 ? 'bg-success w-full' : 'w-0'
                      }`}
                    />
                  </div>
                  <span className={`text-xs font-medium ${passwordStrength.color}`}>
                    {passwordStrength.label}
                  </span>
                </div>
              </div>
            )}
          </div>
          <Input
            label="Confirm New Password"
            type="password"
            value={passwordForm.confirmPassword}
            onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
            error={passwordForm.confirmPassword && passwordForm.newPassword !== passwordForm.confirmPassword ? 'Passwords do not match' : ''}
            required
          />
          <Button
            variant="default"
            loading={isChangingPassword}
            onClick={handleChangePassword}
            disabled={!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword}
          >
            Change Password
          </Button>
        </div>
      </div>

      {/* Two-Factor Authentication */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Two-Factor Authentication</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Add an extra layer of security to your account
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
              twoFactorEnabled ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
            }`}>
              {twoFactorEnabled ? 'Enabled' : 'Disabled'}
            </span>
            {!twoFactorEnabled ? (
              <Button
                variant="default"
                onClick={() => setShowQRCode(true)}
              >
                Enable 2FA
              </Button>
            ) : (
              <Button
                variant="outline"
                loading={isEnabling2FA}
                onClick={handleDisable2FA}
              >
                Disable 2FA
              </Button>
            )}
          </div>
        </div>

        {/* QR Code Setup */}
        {showQRCode && (
          <div className="mt-6 p-4 border border-border rounded-lg">
            <h4 className="font-medium text-foreground mb-4">Set up Two-Factor Authentication</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-4">
                  Scan this QR code with your authenticator app:
                </p>
                <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
                  <div className="w-40 h-40 bg-white rounded-lg flex items-center justify-center">
                    <Icon name="QrCode" size={120} />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Manual entry key: JBSWY3DPEHPK3PXP
                </p>
              </div>
              <div>
                <Input
                  label="Verification Code"
                  type="text"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  placeholder="Enter 6-digit code"
                  maxLength="6"
                />
                <div className="flex space-x-2 mt-4">
                  <Button
                    variant="outline"
                    onClick={() => setShowQRCode(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="default"
                    loading={isEnabling2FA}
                    onClick={handleEnable2FA}
                    disabled={verificationCode.length !== 6}
                  >
                    Verify & Enable
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Backup Codes */}
        {twoFactorEnabled && backupCodes.length > 0 && (
          <div className="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="AlertTriangle" size={20} className="text-warning mt-0.5" />
              <div className="flex-1">
                <h4 className="font-medium text-foreground">Backup Codes</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Save these backup codes in a safe place. You can use them to access your account if you lose your authenticator device.
                </p>
                <div className="grid grid-cols-2 gap-2 font-mono text-sm">
                  {backupCodes.map((code, index) => (
                    <div key={index} className="bg-background p-2 rounded border">
                      {code}
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="mt-3" iconName="Download">
                  Download Codes
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Active Sessions */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Active Sessions</h3>
          <Button variant="outline" iconName="RefreshCw">
            Refresh
          </Button>
        </div>

        <div className="space-y-4">
          {loginSessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                  <Icon name="Monitor" size={20} />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-foreground">{session.device}</span>
                    {session.isCurrent && (
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {session.location} • {session.ipAddress}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Last active: {new Date(session.lastActive).toLocaleString()}
                  </p>
                </div>
              </div>
              {!session.isCurrent && (
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  onClick={() => handleRevokeSession(session.id)}
                >
                  Revoke
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Security Settings */}
      <div className="bg-card rounded-lg p-6 card-shadow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Security Preferences</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <Checkbox
              checked={securitySettings.emailNotifications}
              onChange={(e) => handleSecuritySettingChange('emailNotifications', e.target.checked)}
            />
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground cursor-pointer">
                Email Security Notifications
              </label>
              <p className="text-xs text-muted-foreground mt-1">
                Receive email alerts for security-related activities
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Checkbox
              checked={securitySettings.loginAlerts}
              onChange={(e) => handleSecuritySettingChange('loginAlerts', e.target.checked)}
            />
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground cursor-pointer">
                Login Alerts
              </label>
              <p className="text-xs text-muted-foreground mt-1">
                Get notified when someone logs into your account
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Checkbox
              checked={securitySettings.sessionTimeout}
              onChange={(e) => handleSecuritySettingChange('sessionTimeout', e.target.checked)}
            />
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground cursor-pointer">
                Automatic Session Timeout
              </label>
              <p className="text-xs text-muted-foreground mt-1">
                Automatically log out after 30 minutes of inactivity
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Checkbox
              checked={securitySettings.passwordExpiry}
              onChange={(e) => handleSecuritySettingChange('passwordExpiry', e.target.checked)}
            />
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground cursor-pointer">
                Password Expiry Reminders
              </label>
              <p className="text-xs text-muted-foreground mt-1">
                Remind me to change my password every 90 days
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Deletion */}
      <div className="bg-card rounded-lg p-6 card-shadow border-error/20">
        <h3 className="text-lg font-semibold text-error mb-4">Danger Zone</h3>
        <div className="p-4 bg-error/5 border border-error/20 rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="AlertTriangle" size={20} className="text-error mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-foreground">Delete Account</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Permanently delete your account and all associated data. This action cannot be undone.
              </p>
              <Button variant="destructive" size="sm" className="mt-3">
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityTab;