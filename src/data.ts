import type { Customer } from './domain'

/** Entirely fictional mock data. No real customers, orders, or Brink Commerce data. */
export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Elin Karlsson',
    email: 'elin.karlsson@example.se',
    city: 'Stockholm',
    since: '2023',
    orders: [
      { id: 'ORD-1042', placedAt: '2026-11-28', status: 'Processing', total: '2 499 kr', items: ['Trail jacket', 'Merino base layer'], channel: 'Web store' },
      { id: 'ORD-0987', placedAt: '2026-10-14', status: 'Delivered', total: '899 kr', items: ['Running shoes'], channel: 'Web store' },
      { id: 'ORD-0911', placedAt: '2026-08-02', status: 'Returned', total: '1 299 kr', items: ['Down vest'], channel: 'Mobile app' },
    ],
    comments: [
      { id: 'c1', orderId: 'ORD-1042', body: 'Third order this quarter with a different delivery address each time. Verify identity before dispatch — pattern matches earlier chargeback case.', tag: 'fraud-watch', author: 'Maja (Support)', createdAt: '2026-11-29', pinned: true },
      { id: 'c2', orderId: 'ORD-0987', body: 'Customer reported parcel left at wrong building; carrier confirmed mis-delivery and re-sent.', tag: 'delivery-issue', author: 'Jonas (Logistics)', createdAt: '2026-10-20', pinned: false },
      { id: 'c3', orderId: 'ORD-0911', body: 'Return arrived without tags; refund approved as goodwill after photos provided.', tag: 'general', author: 'Maja (Support)', createdAt: '2026-08-18', pinned: false },
      { id: 'c4', orderId: 'ORD-1042', body: 'Address on this order differs from account address. Ask customer to confirm before shipping.', tag: 'address-check', author: 'Priya (Fraud review)', createdAt: '2026-11-30', pinned: false },
    ],
  },
  {
    id: 'cust-2',
    name: 'Marcus Lindberg',
    email: 'marcus.lindberg@example.se',
    city: 'Gothenburg',
    since: '2022',
    orders: [
      { id: 'ORD-1038', placedAt: '2026-11-25', status: 'Shipped', total: '4 150 kr', items: ['Carbon road bike helmet', 'Cycling jersey'], channel: 'Web store' },
      { id: 'ORD-0995', placedAt: '2026-10-30', status: 'Delivered', total: '1 750 kr', items: ['Winter cycling gloves', 'Overshoes'], channel: 'Web store' },
      { id: 'ORD-0870', placedAt: '2026-06-11', status: 'Delivered', total: '6 900 kr', items: ['Gravel wheelset'], channel: 'Flagship store' },
    ],
    comments: [
      { id: 'c5', orderId: 'ORD-1038', body: 'Long-standing high-value customer; offer free express upgrade on future orders over 3 000 kr.', tag: 'vip', author: 'Sara (CRM)', createdAt: '2026-11-26', pinned: true },
      { id: 'c6', orderId: 'ORD-0870', body: 'Prefers pickup from Gothenburg store; call when ready rather than SMS.', tag: 'general', author: 'Erik (Store)', createdAt: '2026-06-12', pinned: false },
      { id: 'c7', orderId: 'ORD-0995', body: 'Asked for invoice copy for employer wellness benefit; sent as PDF.', tag: 'general', author: 'Sara (CRM)', createdAt: '2026-11-02', pinned: false },
    ],
  },
  {
    id: 'cust-3',
    name: 'Aisha Rahman',
    email: 'aisha.rahman@example.se',
    city: 'Malmö',
    since: '2024',
    orders: [
      { id: 'ORD-1045', placedAt: '2026-12-01', status: 'Processing', total: '649 kr', items: ['Yoga mat', 'Resistance bands'], channel: 'Mobile app' },
      { id: 'ORD-1010', placedAt: '2026-11-05', status: 'Delivered', total: '1 199 kr', items: ['Training leggings'], channel: 'Mobile app' },
    ],
    comments: [
      { id: 'c8', orderId: 'ORD-1010', body: 'Parcel delayed four days at sorting hub; customer kept informed, no escalation.', tag: 'delivery-issue', author: 'Jonas (Logistics)', createdAt: '2026-11-12', pinned: false },
      { id: 'c9', orderId: 'ORD-1045', body: 'New postcode entered at checkout does not match street address. Confirm with customer.', tag: 'address-check', author: 'Maja (Support)', createdAt: '2026-12-02', pinned: true },
    ],
  },
  {
    id: 'cust-4',
    name: 'Tomas Novak',
    email: 'tomas.novak@example.com',
    city: 'Uppsala',
    since: '2025',
    orders: [
      { id: 'ORD-1029', placedAt: '2026-11-18', status: 'Cancelled', total: '3 299 kr', items: ['Smartwatch'], channel: 'Web store' },
      { id: 'ORD-1004', placedAt: '2026-10-28', status: 'Delivered', total: '499 kr', items: ['Watch strap'], channel: 'Web store' },
      { id: 'ORD-0960', placedAt: '2026-09-19', status: 'Returned', total: '2 899 kr', items: ['Noise-cancelling headphones'], channel: 'Marketplace' },
    ],
    comments: [
      { id: 'c10', orderId: 'ORD-1029', body: 'Payment flagged by provider, order cancelled. Do not re-authorise without manual review.', tag: 'fraud-watch', author: 'Priya (Fraud review)', createdAt: '2026-11-18', pinned: true },
      { id: 'c11', orderId: 'ORD-0960', body: 'Returned headphones had mismatched serial number vs. shipped unit. Escalated to returns team.', tag: 'fraud-watch', author: 'Erik (Returns)', createdAt: '2026-10-01', pinned: false },
      { id: 'c12', orderId: 'ORD-1004', body: 'Customer asked about warranty extension options; link sent.', tag: 'general', author: 'Maja (Support)', createdAt: '2026-10-29', pinned: false },
    ],
  },
  {
    id: 'cust-5',
    name: 'Freya Andersen',
    email: 'freya.andersen@example.dk',
    city: 'Copenhagen',
    since: '2023',
    orders: [
      { id: 'ORD-1040', placedAt: '2026-11-27', status: 'Shipped', total: '1 899 kr', items: ['Wool coat'], channel: 'Web store' },
      { id: 'ORD-0933', placedAt: '2026-08-25', status: 'Delivered', total: '2 450 kr', items: ['Leather boots'], channel: 'Web store' },
    ],
    comments: [
      { id: 'c13', orderId: 'ORD-1040', body: 'Gift order — no price information in parcel, please.', tag: 'general', author: 'Sara (CRM)', createdAt: '2026-11-27', pinned: false },
      { id: 'c14', orderId: 'ORD-0933', body: 'Boots exchanged for half size up; customer very happy with handling, left 5-star review.', tag: 'vip', author: 'Maja (Support)', createdAt: '2026-09-05', pinned: false },
    ],
  },
  {
    id: 'cust-6',
    name: 'Omar Haddad',
    email: 'omar.haddad@example.se',
    city: 'Västerås',
    since: '2024',
    orders: [
      { id: 'ORD-1048', placedAt: '2026-12-03', status: 'Processing', total: '1 049 kr', items: ['Board game', 'Card game expansion'], channel: 'Mobile app' },
      { id: 'ORD-0975', placedAt: '2026-10-08', status: 'Delivered', total: '799 kr', items: ['Puzzle 2000 pieces'], channel: 'Web store' },
      { id: 'ORD-0902', placedAt: '2026-07-21', status: 'Delivered', total: '1 599 kr', items: ['Strategy board game'], channel: 'Web store' },
    ],
    comments: [
      { id: 'c15', orderId: 'ORD-0975', body: 'Delivery driver could not access stairwell code; customer updated entry instructions for future orders.', tag: 'delivery-issue', author: 'Jonas (Logistics)', createdAt: '2026-10-10', pinned: true },
      { id: 'c16', orderId: 'ORD-1048', body: 'Asked whether expansion requires base game; confirmed it does, customer already owns it.', tag: 'general', author: 'Maja (Support)', createdAt: '2026-12-03', pinned: false },
    ],
  },
]
