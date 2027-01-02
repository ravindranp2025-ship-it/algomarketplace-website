export const guides = {
  '/python-algo-development': {
    name: 'Python algo trading development',
    intro: 'Custom Python software connects scanners, historical backtests and broker APIs when a platform template cannot represent your workflow.',
    service: 'Python Algo Trading Development',
    sections: [
      ['When is Python the right fit?', 'For NIFTY options automation in Python, a scanner can collect contracts for review in a watchlist. Choose a custom build when you also need a shared event log, historical replay or a broker connection. Confirm the required data and APIs before requesting a quote.'],
      ['What makes a backtest reproducible?', 'Specify the data source, time zone, missing-data policy and cost assumptions. Ask for one short replay with known expected records. Repeating the same input should reproduce the same event sequence. A historical simulation cannot verify future execution.'],
      ['What should I request in the handover?', 'Ask for setup instructions, sample configuration without credentials and a test dataset. Agree how to reproduce a report on a clean machine before signing off.']
    ],
    example: 'Scalper10 Market Simulator'
  },
  '/tradetron-strategy-development': {
    name: 'Tradetron strategy development',
    intro: 'The ₹6,000 Tradetron package covers straightforward rule-based automation. More complex NIFTY options workflows need a scope review before a final quote.',
    service: 'Tradetron Strategy Development',
    sections: [
      ['Can I automate a NIFTY options workflow?', 'Start with a plain-language description of the instruments, number of legs and actions you expect to review. We map supported actions to Tradetron blocks and flag requirements that need a separate application.'],
      ['What should I check in a paper run?', 'Ask to walk through a normal session, a missing quote and a rejected request. Compare the recorded state with the expected result in each case. A paper run checks behavior without demonstrating real fills.'],
      ['Which costs are separate?', 'Check the platform subscription, broker access and future changes separately from the one-time development fee. The ₹6,000 package excludes a separate custom dashboard. Request a dashboard estimate if you need one.']
    ],
    example: 'ATLAS R9 Options Desk'
  },
  '/mt5-ea-development': {
    name: 'MT5 EA development',
    intro: 'We build custom MetaTrader 5 Expert Advisors in MQL5. The ₹6,000 MT5 EA package covers the listed forex and crypto automation features.',
    service: 'MT4/MT5 Expert Advisor Development',
    sections: [
      ['Do I need an indicator or an Expert Advisor?', 'An indicator displays information on a chart. An Expert Advisor can automate actions. If you only need a visual alert, specify that before requesting execution features.'],
      ['How do I brief a developer from outside India?', 'Include your MetaTrader version, broker symbol spelling, account mode and server time zone. A screenshot with account details removed helps explain the intended chart layout. Prices here are in Indian rupees. Confirm payment arrangements when requesting a quote.'],
      ['How can I review the implementation?', 'Request a repeatable Strategy Tester example and compare timestamps and log entries with your written examples. Confirm which source files, presets and installation notes are included.']
    ]
  },
  '/broker-api-integration': {
    name: 'Broker API integration and OpenAlgo',
    intro: 'Connect a TradingView webhook, Python application or monitoring dashboard to a supported broker. The first decision is whether you need data access, execution or both.',
    service: 'OpenAlgo Integration',
    sections: [
      ['Direct broker API or OpenAlgo?', 'A direct integration can suit one broker with specific features. OpenAlgo offers a shared interface for supported workflows. Check each required feature against the chosen broker before deciding.'],
      ['What should an integration test cover?', 'Use a mock environment to replay duplicate alerts, delayed updates and an interrupted connection. Ask to see how the dashboard distinguishes an acknowledged request from a completed action and how it displays an unknown state.'],
      ['What information is safe to share?', 'Send the broker name, public documentation and a redacted example of the desired screen. Keep API secrets, passwords and access tokens out of email, WhatsApp and screenshots.']
    ],
    example: 'VBT Garuda'
  },
  '/trading-dashboard-development': {
    name: 'Custom trading dashboard development',
    intro: 'Compare responsive web terminals, mobile algo trading dashboards and dedicated Android or iOS apps. Advanced custom software starts at ₹15,000. Mobile apps are quoted separately.',
    service: 'Advanced Algo Trading Dashboard',
    sections: [
      ['Can a mobile browser handle my dashboard?', 'A responsive web dashboard can work well for checking status, filtering a watchlist or reviewing activity. If you need platform-specific notifications or device integration, ask for a separate mobile app assessment.'],
      ['Which screens should I prototype first?', 'For a NIFTY options dashboard, start with contract search, a detail chart and a way back to the filtered list. A read-only scanner can be scoped separately from order automation. On a phone, test that the selected instrument and timestamp remain visible.'],
      ['How do I test a handover?', 'Use a sample session to check disconnected, stale and empty states. Compare an exported row with the corresponding screen. Confirm who can view data and who can change settings.']
    ],
    example: 'IndexFlow Pro'
  }
};

export const articles = {
  '/project-brief': {
    name: 'How to brief an algo trading developer',
    intro: 'Two quotes are easier to compare when both developers estimate the same inputs, screens, test cases and handover.',
    sections: [
      ['1. Describe one complete task', 'Example brief — I need a browser scanner for NIFTY options. A user filters the list, opens one chart and exports the filtered rows. This version is read-only. I need it to work on a laptop and a phone.'],
      ['2. Define acceptance tests', 'Give the developer a small fictional dataset. Specify the rows that should appear after filtering. Ask what happens when the feed stops, the user refreshes or a result is empty. For historical backtesting software, include the expected timestamps and a sample report format.'],
      ['3. Separate costs', 'Compare the price of the build with data subscriptions, hosting, broker charges and maintenance. Ask each developer to list milestones, tax treatment, included revisions and the cost of adding a second platform.'],
      ['4. Agree on delivery', 'List source files, setup notes, demonstration recordings and test fixtures that you expect. Set a review date and define how issues will be reported. Keep customer data, credentials and confidential rules out of the initial enquiry.']
    ]
  },
  '/privacy-policy': {
    name: 'Privacy Policy',
    intro: 'AlgoMarketplace.in uses information to respond to enquiries, prepare quotations and deliver agreed software projects. Measuring visits with Google Analytics is optional.',
    sections: [
      ['Enquiries and project delivery', 'When you submit an enquiry, we collect your name, mobile number, service and project brief, plus any email and budget you provide. We use these details to reply, prepare quotations and manage project follow-up. We record your consent time and privacy policy version. Submitting an enquiry does not subscribe you to marketing communications.'],
      ['Information storage and security', 'Cloudflare Turnstile checks for spam. We use Google Apps Script to save enquiries in a private Google Sheet and send our team an email notification containing your contact and project details. Access to customer enquiry information is restricted to authorised personnel.'],
      ['Data retention', 'For enquiries that do not become projects, we delete or anonymise enquiry records and associated notification emails 12 months after the last meaningful contact, unless a legal obligation requires longer retention. For accepted projects, we retain records only as needed for project delivery, agreed support and applicable legal obligations.'],
      ['Enquiry source', 'To understand how customers find us, we include the landing page path, referring website hostname and available campaign tags with your submission.'],
      ['WhatsApp transfer', 'Continuing on WhatsApp after submission shares your enquiry reference, selected service and project brief with WhatsApp through a link before you press Send. The link may remain in your browser history. You may instead use direct WhatsApp chat or email dev@algomarketplace.in without submitting the enquiry form.'],
      ['Confidential information', 'We protect customer strategies and confidential project information and use them only for the agreed work. A non-disclosure agreement (NDA) is available by mutual agreement. Please keep passwords, API keys, account details and proprietary trading rules out of initial enquiries.'],
      ['Website services', 'Cloudflare hosts the website and collects performance data. Google Fonts supplies typefaces. These providers may receive technical information such as your IP address. WhatsApp and email providers handle information under their respective privacy policies.'],
      ['Optional analytics', 'Where available, Google Analytics 4 runs only if you choose Allow analytics. Declining does not affect enquiries or demos. We use analytics cookies to measure page and demo views, selected traffic sources and campaigns, consultation and contact clicks, form starts and confirmed enquiries. Google receives technical information such as browser and device details and processes your IP address to estimate approximate location. We do not send enquiry details, names, phone numbers, email addresses, lead references or WhatsApp messages to Analytics. We do not enable advertising features.'],
      ['Your analytics choice', 'We remember your choice in this browser for up to 180 days. If you opt in, we also use local browser storage to help avoid counting the same enquiry twice. You can change your choice through Analytics settings in the footer or below a demo. Withdrawing consent stops future measurement and removes our analytics cookies in this browser. It does not erase data already collected.'],
      ['Privacy enquiries', 'Contact dev@algomarketplace.in with questions about your information or to request access, correction or deletion.']
    ]
  },
  '/terms-of-service': {
    name: 'Terms of Service',
    intro: 'AlgoMarketplace.in provides custom software development services. Website prices describe the listed packages. Your individual project quotation sets out the agreed terms for your work.',
    sections: [
      ['Project quotation', 'We agree with you on the scope, deliverables, pricing, payment milestones, source code ownership, revisions, support duration and delivery timelines in the individual project quotation.'],
      ['Changes and third-party costs', 'Requirements outside the agreed scope may require a separate quotation. Third-party subscriptions, broker charges, virtual private server (VPS) costs and other hosting costs are separate unless explicitly included in your quotation.'],
      ['Confidentiality', 'We protect customer strategies and confidential project information. An NDA is available by mutual agreement.'],
      ['Trading risk and demonstrations', 'We provide software development services, not investment advice. The public demonstrations use simulated data and do not place real orders. We do not promise trading profits, guarantee returns or assure investment performance. Trading involves risk of loss.']
    ]
  },
  '/refund-policy': {
    name: 'Cancellation and Refund Policy',
    intro: 'Cancellation and refund eligibility depend on the agreed project terms, work completed, costs incurred and applicable law.',
    sections: [
      ['Before payment', 'Review the cancellation and refund terms in your individual project quotation. Ask for clarification before making a payment.'],
      ['Requesting a review', 'Email dev@algomarketplace.in with your project reference, a brief explanation and the relevant payment date or milestone, if applicable. Do not send card details, passwords or broker credentials.']
    ]
  }
};
