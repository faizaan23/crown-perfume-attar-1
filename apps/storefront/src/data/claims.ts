export interface ClaimRecord {
  id: string;
  statement: string;
  status: 'verified' | 'softened' | 'owner-approval-required';
  note: string;
}

export const CLAIMS: ClaimRecord[] = [
  {
    id: 'alcohol_free_attar',
    statement: 'Attar oils are alcohol-free.',
    status: 'verified',
    note: 'Applies only to attar category, never spray perfumes.',
  },
  {
    id: 'srk_name_risk',
    statement: 'Renamed to Royal Crown (owner-approved display name)',
    status: 'verified',
    note: 'Owner renamed SRK to Royal Crown. Legal trademark clearance is not claimed.',
  },
  {
    id: 'mukhalat_rawdha_size',
    statement: 'Mukhalat and Rawdha confirmed at 10ml (owner confirmed 2026-12-29)',
    status: 'verified',
    note: 'Owner confirmed both Mukhalat and Rawdha are 10ml.',
  },
  {
    id: 'return_window_7_days',
    statement: 'Proposed 7-day unopened change-of-mind return window',
    status: 'owner-approval-required',
    note: 'Do not publish as final policy or MerchantReturnPolicy schema until owner approval flag is true.',
  },
];
