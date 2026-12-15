import type { ComplianceStatus } from 'types/assets';

export const getComplianceStatus = (
  expiredDocs: number,
  expiringSoonDocs: number
): ComplianceStatus => {
  if (expiredDocs > 0) {
    return 'OVERDUE';
  }

  if (expiringSoonDocs > 0) {
    return 'EXPIRING';
  }

  return 'COMPLIANT';
};
