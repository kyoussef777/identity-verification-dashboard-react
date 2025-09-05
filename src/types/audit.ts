export interface AuditEntry {
  id: string;
  timestamp: Date;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  result: 'success' | 'failure';
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, any>;
}

export interface AuditFilter {
  action?: string;
  user?: string;
  resource?: string;
  result?: 'success' | 'failure';
  dateRange?: {
    start: Date;
    end: Date;
  };
}