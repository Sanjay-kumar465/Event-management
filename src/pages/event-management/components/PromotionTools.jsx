import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const PromotionTools = ({ promotionData, onUpdatePromotion }) => {
  const [activeSection, setActiveSection] = useState('social');

  const socialPlatforms = [
    { id: 'facebook', name: 'Facebook', icon: 'Facebook', connected: true, posts: 12 },
    { id: 'twitter', name: 'Twitter', icon: 'Twitter', connected: true, posts: 8 },
    { id: 'linkedin', name: 'LinkedIn', icon: 'Linkedin', connected: false, posts: 0 },
    { id: 'instagram', name: 'Instagram', icon: 'Instagram', connected: true, posts: 15 }
  ];

  const emailCampaigns = [
    {
      id: 1,
      name: 'Event Announcement',
      status: 'sent',
      recipients: 1250,
      openRate: '24.5%',
      clickRate: '3.2%',
      sentDate: '2025-07-20'
    },
    {
      id: 2,
      name: 'Early Bird Reminder',
      status: 'scheduled',
      recipients: 1180,
      scheduledDate: '2025-07-25'
    },
    {
      id: 3,
      name: 'Final Call',
      status: 'draft',
      recipients: 0
    }
  ];

  const marketingAssets = [
    {
      id: 1,
      name: 'Event Banner',
      type: 'image',
      format: 'PNG',
      size: '1920x1080',
      downloads: 45
    },
    {
      id: 2,
      name: 'Social Media Kit',
      type: 'zip',
      format: 'ZIP',
      size: '15.2 MB',
      downloads: 23
    },
    {
      id: 3,
      name: 'Event Flyer',
      type: 'pdf',
      format: 'PDF',
      size: 'A4',
      downloads: 67
    }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      'sent': { color: 'bg-green-100 text-green-800', label: 'Sent' },
      'scheduled': { color: 'bg-blue-100 text-blue-800', label: 'Scheduled' },
      'draft': { color: 'bg-gray-100 text-gray-800', label: 'Draft' }
    };
    const config = statusConfig[status] || statusConfig.draft;
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const getFileIcon = (type) => {
    const iconMap = {
      'image': 'Image',
      'pdf': 'FileText',
      'zip': 'Archive'
    };
    return iconMap[type] || 'File';
  };

  return (
    <div className="space-y-6">
      {/* Section Navigation */}
      <div className="flex space-x-1 bg-muted p-1 rounded-lg">
        {[
          { id: 'social', label: 'Social Media', icon: 'Share2' },
          { id: 'email', label: 'Email Campaigns', icon: 'Mail' },
          { id: 'assets', label: 'Marketing Assets', icon: 'Image' }
        ].map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-150 ${
              activeSection === section.id
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={section.icon} size={16} />
            <span>{section.label}</span>
          </button>
        ))}
      </div>

      {/* Social Media Section */}
      {activeSection === 'social' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Social Media Integration</h3>
            <Button
              variant="outline"
              iconName="Plus"
              iconPosition="left"
              onClick={() => onUpdatePromotion('connect-platform')}
            >
              Connect Platform
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {socialPlatforms.map((platform) => (
              <div key={platform.id} className="bg-card border border-border rounded-lg p-6 card-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                      <Icon name={platform.icon} size={20} className="text-foreground" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{platform.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {platform.connected ? `${platform.posts} posts` : 'Not connected'}
                      </p>
                    </div>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${platform.connected ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                </div>

                <div className="space-y-2">
                  {platform.connected ? (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        fullWidth
                        iconName="Edit"
                        onClick={() => onUpdatePromotion('create-post', platform.id)}
                      >
                        Create Post
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        fullWidth
                        iconName="BarChart3"
                        onClick={() => onUpdatePromotion('view-analytics', platform.id)}
                      >
                        View Analytics
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="default"
                      size="sm"
                      fullWidth
                      iconName="Link"
                      onClick={() => onUpdatePromotion('connect', platform.id)}
                    >
                      Connect Account
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Email Campaigns Section */}
      {activeSection === 'email' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Email Campaigns</h3>
            <Button
              variant="default"
              iconName="Plus"
              iconPosition="left"
              onClick={() => onUpdatePromotion('create-campaign')}
            >
              Create Campaign
            </Button>
          </div>

          <div className="bg-card border border-border rounded-lg card-shadow">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left p-4 font-medium text-foreground">Campaign Name</th>
                    <th className="text-left p-4 font-medium text-foreground">Status</th>
                    <th className="text-left p-4 font-medium text-foreground">Recipients</th>
                    <th className="text-left p-4 font-medium text-foreground">Performance</th>
                    <th className="text-left p-4 font-medium text-foreground">Date</th>
                    <th className="w-24 p-4 font-medium text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {emailCampaigns.map((campaign) => (
                    <tr key={campaign.id} className="border-t border-border hover:bg-muted/30">
                      <td className="p-4">
                        <span className="font-medium text-foreground">{campaign.name}</span>
                      </td>
                      <td className="p-4">{getStatusBadge(campaign.status)}</td>
                      <td className="p-4 text-muted-foreground">
                        {campaign.recipients.toLocaleString()}
                      </td>
                      <td className="p-4">
                        {campaign.status === 'sent' ? (
                          <div className="text-sm">
                            <div className="text-muted-foreground">Open: {campaign.openRate}</div>
                            <div className="text-muted-foreground">Click: {campaign.clickRate}</div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </td>
                      <td className="p-4 text-muted-foreground">
                        {campaign.sentDate && new Date(campaign.sentDate).toLocaleDateString()}
                        {campaign.scheduledDate && `Scheduled: ${new Date(campaign.scheduledDate).toLocaleDateString()}`}
                        {campaign.status === 'draft' && 'Draft'}
                      </td>
                      <td className="p-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="MoreHorizontal"
                          onClick={() => onUpdatePromotion('edit-campaign', campaign)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Marketing Assets Section */}
      {activeSection === 'assets' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Marketing Assets</h3>
            <Button
              variant="outline"
              iconName="Upload"
              iconPosition="left"
              onClick={() => onUpdatePromotion('upload-asset')}
            >
              Upload Asset
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {marketingAssets.map((asset) => (
              <div key={asset.id} className="bg-card border border-border rounded-lg p-6 card-shadow">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                    <Icon name={getFileIcon(asset.type)} size={20} className="text-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground truncate">{asset.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {asset.format} • {asset.size}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-muted-foreground">
                    {asset.downloads} downloads
                  </span>
                  <div className="flex space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Download"
                      onClick={() => onUpdatePromotion('download-asset', asset)}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Share2"
                      onClick={() => onUpdatePromotion('share-asset', asset)}
                    />
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  iconName="Eye"
                  onClick={() => onUpdatePromotion('preview-asset', asset)}
                >
                  Preview
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PromotionTools;