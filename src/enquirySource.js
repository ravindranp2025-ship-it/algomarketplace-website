import { campaignKeys } from './enquiry';

// Capture the initial document only in memory, before client-side navigation.
export const source = typeof window === 'undefined' ? {} : {
  landing: location.pathname,
  referrer: document.referrer ? new URL(document.referrer).hostname : '',
  ...Object.fromEntries(campaignKeys.map(k => [k,new URLSearchParams(location.search).get(k) || '']))
};
