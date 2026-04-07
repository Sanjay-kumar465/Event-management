// Role configurations and permissions
export const USER_ROLES = {
  ADMIN: 'Admin',
  ORGANIZER: 'Event Organizer',
  MANAGER: 'Event Manager',
  USER: 'User'
};

export const ROLE_PERMISSIONS = {
  [USER_ROLES.ADMIN]: {
    canManageUsers: true,
    canManageAllEvents: true,
    canViewAnalytics: true,
    canManageSystem: true,
    canAccessAllFeatures: true,
    canManageRoles: true,
    canViewReports: true,
    canManagePayments: true
  },
  [USER_ROLES.ORGANIZER]: {
    canCreateEvents: true,
    canManageOwnEvents: true,
    canViewEventAnalytics: true,
    canManageAttendees: true,
    canAccessPromotionTools: true,
    canViewBasicReports: true,
    canManageTickets: true
  },
  [USER_ROLES.MANAGER]: {
    canManageTeamEvents: true,
    canViewTeamAnalytics: true,
    canManageTeamMembers: true,
    canViewOperationalReports: true,
    canApproveEvents: true,
    canManageResources: true
  },
  [USER_ROLES.USER]: {
    canRegisterForEvents: true,
    canViewOwnRegistrations: true,
    canManageProfile: true,
    canViewPublicEvents: true
  }
};

export const NAVIGATION_ITEMS = {
  [USER_ROLES.ADMIN]: [
    { label: 'Admin Dashboard', path: '/dashboard/admin', icon: 'Settings' },
    { label: 'User Management', path: '/admin/users', icon: 'Users' },
    { label: 'System Analytics', path: '/admin/analytics', icon: 'BarChart3' },
    { label: 'Event Management', path: '/event-management', icon: 'Calendar' },
    { label: 'Reports', path: '/admin/reports', icon: 'FileText' },
    { label: 'Settings', path: '/admin/settings', icon: 'Cog' }
  ],
  [USER_ROLES.ORGANIZER]: [
    { label: 'My Dashboard', path: '/dashboard/organizer', icon: 'LayoutDashboard' },
    { label: 'Create Event', path: '/event-creation-wizard', icon: 'Plus' },
    { label: 'My Events', path: '/event-management', icon: 'Calendar' },
    { label: 'Analytics', path: '/event-analytics', icon: 'BarChart3' },
    { label: 'Attendees', path: '/attendee-management', icon: 'Users' }
  ],
  [USER_ROLES.MANAGER]: [
    { label: 'Manager Dashboard', path: '/dashboard/manager', icon: 'Briefcase' },
    { label: 'Team Events', path: '/team-events', icon: 'Calendar' },
    { label: 'Team Analytics', path: '/team-analytics', icon: 'TrendingUp' },
    { label: 'Team Management', path: '/team-management', icon: 'Users' },
    { label: 'Reports', path: '/manager/reports', icon: 'FileText' }
  ],
  [USER_ROLES.USER]: [
    { label: 'My Dashboard', path: '/dashboard/user', icon: 'Home' },
    { label: 'Browse Events', path: '/browse-events', icon: 'Search' },
    { label: 'My Registrations', path: '/my-registrations', icon: 'Ticket' },
    { label: 'Profile', path: '/profile-settings', icon: 'User' }
  ]
};

export const getRolePermissions = (role) => {
  return ROLE_PERMISSIONS[role] || {};
};

export const hasPermission = (userRole, permission) => {
  const permissions = getRolePermissions(userRole);
  return permissions[permission] || false;
};

export const getRoleNavigationItems = (role) => {
  return NAVIGATION_ITEMS[role] || NAVIGATION_ITEMS[USER_ROLES.USER];
};

export const getRoleColor = (role) => {
  switch (role) {
    case USER_ROLES.ADMIN:
      return 'red';
    case USER_ROLES.ORGANIZER:
      return 'blue';
    case USER_ROLES.MANAGER:
      return 'green';
    case USER_ROLES.USER:
    default:
      return 'gray';
  }
};

export const getRoleDisplayName = (role) => {
  return role || 'User';
};

export const isHigherRole = (userRole, compareRole) => {
  const roleHierarchy = {
    [USER_ROLES.ADMIN]: 4,
    [USER_ROLES.MANAGER]: 3,
    [USER_ROLES.ORGANIZER]: 2,
    [USER_ROLES.USER]: 1
  };

  return (roleHierarchy[userRole] || 0) > (roleHierarchy[compareRole] || 0);
};