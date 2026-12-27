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
    statement: 'SRK product name trademark check',
    status: 'owner-approval-required',
    note: 'Keep slug figuier-botanique-perfume-50ml; avoid SRK in schema/feed titles until written owner approval.',
  },
  {
    id: 'mukhalat_rawdha_size',
    statement: 'Mukhalat and Rawdha net quantity (10ml vs 12ml)',
    status: 'owner-approval-required',
    note: 'Label-photo confirmation required before feedReady=true.',
  },
  {
    id: 'return_window_7_days',
    statement: 'Proposed 7-day unopened change-of-mind return window',
    status: 'owner-approval-required',
    note: 'Do not publish as final policy or MerchantReturnPolicy schema until owner approval flag is true.',
  },
];
