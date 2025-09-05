export interface VerificationRequest {
  id: string;
  timestamp: Date;
  status: 'pending' | 'approved' | 'rejected' | 'flagged';
  riskScore: number;
  applicantName: string;
  applicantEmail: string;
  checks: {
    identity: boolean;
    aml: boolean;
    fraud: boolean;
    pep: boolean;
  };
  metadata?: {
    ipAddress?: string;
    userAgent?: string;
    country?: string;
  };
}

export interface VerificationMetrics {
  totalRequests: number;
  approvalRate: number;
  avgRiskScore: number;
  fraudDetected: number;
  pendingRequests: number;
}