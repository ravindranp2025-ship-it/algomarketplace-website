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
    service: 'Custom Algo Strategy Development',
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
    intro: 'AlgoMarketplace.in collects only the information needed to respond to enquiries, prepare quotations and deliver agreed software projects.',
    sections: [
      ['Enquiries and project delivery', 'The WhatsApp form asks for a service and a brief project overview. Include a broker name only if relevant. We use the contact details you share to communicate with you.'],
      ['WhatsApp transfer', 'When you continue to WhatsApp, the information you enter is transferred to WhatsApp in a link before you press Send. The link may remain in your browser history. The website does not store a separate form submission. You can email dev@algomarketplace.in instead.'],
      ['Confidential information', 'We protect customer strategies and confidential project information and use them only for the agreed work. A non-disclosure agreement (NDA) is available by mutual agreement. Keep passwords, API keys, account details and proprietary trading rules out of initial enquiries.'],
      ['Website services', 'Cloudflare hosts the website and collects performance data. Google Fonts supplies typefaces. These providers may receive technical information such as your IP address. WhatsApp and email providers handle information under their own privacy policies. Google Analytics 4 is disabled.'],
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
