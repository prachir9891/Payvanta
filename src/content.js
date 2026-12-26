export const partners = [
  {
    path: '/distributor',
    variant: 'keys',
    name: 'Distributors',
    badge: 'Distribution & Supply',
    metricLabel: 'Key Ledger',
    title: 'Put every EMI key to work.',
    intro: 'Procure activation keys in bulk, allocate store-level quotas, and monitor live activations across your entire retail network.',
    summary: 'Centralise bulk activation key inventory, assign outlet-wise balances, and monitor live activations across your dealer network.',
    highlights: [
      'Bulk key procurement & instant outlet transfers',
      'Live balance tracking with low-stock visibility',
      'Store-by-store activation & usage reporting',
    ],
    cta: 'Explore distributor tools',
    heading: 'From bulk procurement to the retail counter',
    steps: [
      ['Forecast key demand', 'Use recent store-level activations to plan bulk key purchases and keep buffer stock ready for peak retail seasons.'],
      ['Allocate by outlet', 'Assign starting key balances to each participating retailer and review remaining inventory before issuing fresh batches.'],
      ['Audit network activity', 'Compare keys issued against verified activations so you can spot fast-moving outlets and replenish proactively.'],
    ],
    example: 'A distributor purchases 500 activation keys and allocates 80 to a new outlet. Once 65 handsets are enrolled, the portal flags the remaining 15 keys so the next batch is ready before weekend demand.',
    prompt: 'How many retail outlets do you manage?',
  },
  {
    path: '/retailer',
    variant: 'shield',
    name: 'Retailers',
    badge: 'Point of Sale',
    metricLabel: 'Fast Enrolment',
    title: 'Start every EMI plan cleanly at checkout.',
    intro: 'Walk buyers through their schedule, enrol eligible Android handsets in seconds, and let automated reminders handle routine follow-ups.',
    summary: 'Enrol eligible Android handsets at checkout in seconds, link verified EMI schedules, and eliminate manual payment follow-ups.',
    highlights: [
      'Guided Android device check & quick enrolment',
      'Clear repayment terms shared at handover',
      'Instant status lookup for customer queries',
    ],
    cta: 'Explore retailer workflow',
    heading: 'A transparent checkout built for higher trust',
    steps: [
      ['Verify the EMI schedule', 'Confirm the financed amount, due dates, authorised payment channels, and device policy clearly with the buyer before handover.'],
      ['Enrol the handset', 'Check Android compatibility, link the IMEI to the approved financing plan, and activate protection using an available store key.'],
      ['Track account health', 'Monitor active plans from one screen and coordinate directly with the lending team whenever a payment needs verification.'],
    ],
    example: 'A customer finances a smartphone on six monthly instalments of ₹2,499. Before handing over the box, the store executive confirms the first due date and verifies active enrolment in under a minute.',
    prompt: 'How many smartphones do you finance each month?',
  },
  {
    path: '/lenders',
    variant: 'payments',
    name: 'Lenders & NBFCs',
    badge: 'Credit & Recovery',
    metricLabel: 'Policy Engine',
    title: 'Connect repayment status directly to device access.',
    intro: 'Equip collections and operations teams with real-time portfolio visibility, consistent policy enforcement, and verified unlock workflows.',
    summary: 'Standardise repayment policies across retail partners, automate timely reminders, and restore access instantly once payments clear.',
    highlights: [
      'Configurable reminder & grace-period rules',
      'Policy-driven restriction on overdue accounts',
      'Audit-ready payment verification & unlock trail',
    ],
    cta: 'Explore lender controls',
    heading: 'A disciplined recovery workflow built for scale',
    steps: [
      ['Configure policy rules', 'Set reminder cadences, grace periods, and restriction thresholds while ensuring customers receive terms upfront at activation.'],
      ['Monitor overdue queues', 'Track upcoming dues, overdue instalments, and active device restrictions across every partner store from one dashboard.'],
      ['Reconcile & restore', 'Match incoming UTR or payment references to the loan account so Payvanta automatically lifts restrictions upon confirmation.'],
    ],
    example: 'When a borrower pays on the due date and requests confirmation, the lending ops team verifies the reference in seconds and updates the ledger—restoring normal device access automatically.',
    prompt: 'How does your team currently reconcile EMI collections?',
  },
]

export const platformModules = [
  {
    code: '01',
    tag: 'Inventory',
    title: 'Key inventory control',
    copy: 'Purchase activation keys in bulk, allocate balances by outlet, and audit remaining stock before top-ups.',
  },
  {
    code: '02',
    tag: 'Onboarding',
    title: 'Point-of-sale enrolment',
    copy: 'Bind eligible Android smartphones to approved EMI schedules at checkout with clear customer consent.',
  },
  {
    code: '03',
    tag: 'Engagement',
    title: 'Automated payment alerts',
    copy: 'Deliver scheduled pre-due and overdue reminders with exact instalment amounts and payment instructions.',
  },
  {
    code: '04',
    tag: 'Enforcement',
    title: 'Policy-based device access',
    copy: 'Apply agreed device restrictions on overdue plans and restore access automatically once settlement is verified.',
  },
  {
    code: '05',
    tag: 'Analytics',
    title: 'Portfolio & collection telemetry',
    copy: 'Track active devices, upcoming dues, overdue cohorts, and store-level collection performance in real time.',
  },
  {
    code: '06',
    tag: 'Operations',
    title: 'Unified network hierarchy',
    copy: 'Manage distributors, retail counters, lending teams, and financed devices from one role-based workspace.',
  },
]

export const benefits = [
  ['Device protection', 'Policy-enforced Android EMI lock'],
  ['Payment tracking', 'Real-time instalment & UTR ledger'],
  ['Recovery insights', 'Outlet & portfolio risk visibility'],
]

export const pillars = [
  ['Shared source of truth', 'Retailers, distributors, and lenders operate on the same live repayment and device state—eliminating blind follow-ups.'],
  ['Transparent customer consent', 'Buyers know their first due date, grace period, and support contacts before leaving the counter.'],
  ['Disciplined recovery at scale', 'Automated reminders handle routine collections while policy controls protect lender capital without friction.'],
]

export const faq = [
  ['Customers', 'How do I check my next EMI date?', 'Check the repayment schedule in your finance agreement or the latest payment reminder. If the dates differ, confirm the correct date with your lender before paying.'],
  ['Customers', 'When can my phone be restricted?', 'The terms you agreed to at purchase determine when restrictions can apply. Ask your lender about the due date, any grace period and which functions the policy covers.'],
  ['Customers', 'I paid my EMI. Why is access still restricted?', 'The lender needs to match your payment to your account. Keep the receipt and contact the lender through its official support channel. Ask them to confirm the payment and the device status.'],
  ['Customers', 'What happens after my final EMI?', 'Ask your lender to confirm the outstanding balance is zero and that the device has been released from the repayment policy. Keep the closure confirmation with your purchase records.'],
  ['Customers', 'How do I verify an authorised payment channel?', 'Always pay only through the UPI ID, virtual account, or payment link specified in your loan agreement or official lender app. Avoid sharing receipts or paying through unverified third-party numbers.'],
  ['Partners', 'What is an activation key?', 'A key enables a retailer to enrol a supported phone in a financed device plan. Distributors can purchase keys in bulk and assign them to participating outlets.'],
  ['Partners', 'Can I activate any Android smartphone?', 'Compatibility depends on the model, Android version and enrolment method. Confirm the supported models with the Payvanta team before offering a plan.'],
  ['Partners', 'How can I see which shops need more keys?', 'Compare available keys with recent activations for each outlet. A store that activates ten devices a week and has five keys left may need a fresh allocation soon.'],
  ['Partners', 'How do reminders and restrictions work together?', 'Reminders can go out before and after the due date. Device restrictions depend on the agreed policy and the outstanding balance. Payment verification allows access to be restored.'],
  ['Partners', 'What can a lending team track?', 'Teams can review active devices, outstanding instalments, payment confirmations and retailer activity. These records help staff decide which cases need a personal follow-up.'],
]

export const articles = [
  {
    slug: 'checkout-checklist',
    category: 'Retailers',
    readTime: '3 min read',
    featured: true,
    title: 'Five things to check before handing over a financed phone',
    summary: 'A practical counter checklist to prevent payment disputes, enrolment errors, and missed first instalments at checkout.',
    takeaways: [
      'Verify IMEI and approved finance plan match before activation',
      'Walk the buyer through first due date, grace period, and support contact',
    ],
    sections: [
      ['1. Match the phone to the agreement', 'Check the model and device identifier against the approved sale. If the buyer changes their choice at the counter, update the agreement through your financing partner before activation.'],
      ['2. Read the first due date aloud', 'A customer may remember the monthly amount but forget when payments start. Point to the first due date, then show the remaining dates on the schedule.'],
      ['3. Explain the device policy', 'Describe what happens if a payment is late, including any grace period and the conditions for restoring access. Give the customer a chance to ask questions before enrolment.'],
      ['4. Confirm the activation', 'Use a key from your store’s allocation. Check the device status and the linked payment schedule before completing the sale.'],
      ['5. Share the support route', 'Show the buyer how to contact the lender and where to find the authorised payment method. Make sure they leave with a copy of the agreement and the purchase receipt.'],
    ],
  },
  {
    slug: 'stocking-activation-keys',
    category: 'Distributors',
    readTime: '4 min read',
    title: 'How many activation keys does each store need?',
    summary: 'Use weekly activation velocity and replenishment lead time to plan smarter store-level key allocations.',
    takeaways: [
      'Calculate rolling 4-week outlet activation averages before top-ups',
      'Keep reserve buffer stock ready ahead of festival and launch peaks',
    ],
    sections: [
      ['Start with actual activations', 'Take four typical weeks of activations for one outlet. If the store activated 18, 22, 16 and 24 phones, it used 80 keys over four weeks, or 20 per week on average.'],
      ['Account for the time between allocations', 'If you review balances every two weeks, this store may need around 40 keys until the next review. Ask the retailer whether a promotion or new handset launch could increase demand.'],
      ['Check the current balance', 'An outlet with 12 unused keys needs another 28 to reach the two-week estimate. Add a reserve based on past sales peaks and how quickly you can top up the balance.'],
      ['Revisit the estimate', 'At the next review, compare your estimate with actual usage. A new outlet may need more frequent checks until it has a reliable sales history.'],
    ],
  },
  {
    slug: 'reconciliation-playbook',
    category: 'Lenders & NBFCs',
    readTime: '4 min read',
    title: 'Building an audit-ready EMI reconciliation workflow',
    summary: 'Standardise payment confirmation, exception handling, and automatic device unlock across partner retail networks.',
    takeaways: [
      'Tie every restriction and unlock event to a verified payment reference',
      'Eliminate manual dealer calls with unified overdue & settlement queues',
    ],
    sections: [
      ['1. Standardise policy thresholds', 'Define uniform reminder windows, grace periods, and restriction triggers across participating retail cohorts so field teams and borrowers see consistent rules.'],
      ['2. Centralise UTR matching', 'Route payment receipts and transaction references into a single reconciliation queue so operations staff can verify pending settlements without chasing store executives.'],
      ['3. Trigger automated restoration', 'Once a due instalment is marked settled in the ledger, restore device access automatically and update the borrower’s next due date in real time.'],
      ['4. Review exception cohorts weekly', 'Audit disputed receipts, partial payments, and repeated overdue accounts to refine reminder timing and partner training.'],
    ],
  },
  {
    slug: 'payment-confirmation',
    category: 'Customers',
    readTime: '3 min read',
    title: 'What to do when your EMI payment is still pending',
    summary: 'Find the exact transaction details your lender needs to verify and clear a recent payment quickly.',
    takeaways: [
      'Save the UTR/transaction reference before raising a support request',
      'Avoid duplicate payments while a debit is under lender verification',
    ],
    sections: [
      ['Find your receipt', 'Check the payment history in the app or service you used. Save the transaction reference, amount and date. Check whether the payment shows as successful, pending or failed.'],
      ['Contact your lender', 'Use the support details on your agreement or the lender’s official website. Ask whether the payment has reached the correct account and what happens next.'],
      ['Check before paying again', 'If the money has left your account, ask the lender and payment provider to check the transaction before making another payment. Keep any support reference they give you.'],
      ['Confirm the device status', 'After the payment is verified, check whether the lender has updated the plan and restored access under your agreement. If the restriction persists, follow up using your support reference.'],
    ],
  },
]
