export const policy = 'enquiries-v1';
export const services = [
  'Tradetron Strategy Development', 'MT5 EA Development', 'Advanced Algo Trading Dashboard',
  'Custom Trading Software', 'Mobile App Development', 'Custom Software and Business Automation',
  'Other Requirements'
];
export function selection(value) {
  if (services.includes(value)) return value;
  if (value === 'MT4/MT5 Expert Advisor Development') return services[1];
  if (['Python Algo Trading Development', 'TradingView Pine Script Development',
    'OpenAlgo Integration', 'Custom Algo Strategy Development'].includes(value)) return services[3];
  return '';
}
export const campaignKeys = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_id'];
export const limits = { name:100, phone:25, email:254, service:60, budget:80, message:1800 };
export const phonePattern = '^\\+[1-9][0-9]{7,14}$';
export const normalize = phone => phone.replace(/[ ()-]/g,'');
