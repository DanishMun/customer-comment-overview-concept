export type Tag = 'fraud-watch' | 'delivery-issue' | 'vip' | 'address-check' | 'general'

export interface Order {
  id: string
  placedAt: string // ISO date
  status: 'Delivered' | 'Shipped' | 'Processing' | 'Returned' | 'Cancelled'
  total: string
  items: string[]
  channel: string
}

export interface OrderComment {
  id: string
  orderId: string
  body: string
  tag: Tag
  author: string
  createdAt: string // ISO date
  pinned: boolean
}

export interface Customer {
  id: string
  name: string
  email: string
  city: string
  since: string
  orders: Order[]
  comments: OrderComment[]
}

export interface AggregatedComment extends OrderComment {
  order: Order
}

export const TAG_LABELS: Record<Tag, string> = {
  'fraud-watch': 'Fraud watch',
  'delivery-issue': 'Delivery issue',
  vip: 'VIP',
  'address-check': 'Address check',
  general: 'General',
}

/** Aggregate every comment across all of a customer's orders, newest first,
 *  with pinned comments surfaced ahead of unpinned ones. */
export function aggregateComments(customer: Customer): AggregatedComment[] {
  const orderById = new Map(customer.orders.map((o) => [o.id, o]))
  return customer.comments
    .filter((c) => orderById.has(c.orderId))
    .map((c) => ({ ...c, order: orderById.get(c.orderId)! }))
    .sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
      return b.createdAt.localeCompare(a.createdAt)
    })
}

export function filterByTag(
  comments: AggregatedComment[],
  tag: Tag | 'all',
): AggregatedComment[] {
  if (tag === 'all') return comments
  return comments.filter((c) => c.tag === tag)
}

export function togglePin(customer: Customer, commentId: string): Customer {
  return {
    ...customer,
    comments: customer.comments.map((c) =>
      c.id === commentId ? { ...c, pinned: !c.pinned } : c,
    ),
  }
}

export interface CustomerSummary {
  totalComments: number
  pinnedCount: number
  hasFraudWatch: boolean
  lastCommentDate: string | null
  orderCount: number
}

export function summarize(customer: Customer): CustomerSummary {
  const dates = customer.comments.map((c) => c.createdAt).sort()
  return {
    totalComments: customer.comments.length,
    pinnedCount: customer.comments.filter((c) => c.pinned).length,
    hasFraudWatch: customer.comments.some((c) => c.tag === 'fraud-watch'),
    lastCommentDate: dates.length ? dates[dates.length - 1] : null,
    orderCount: customer.orders.length,
  }
}

export function searchCustomers(customers: Customer[], query: string): Customer[] {
  const q = query.trim().toLowerCase()
  if (!q) return customers
  return customers.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.orders.some((o) => o.id.toLowerCase().includes(q)),
  )
}

export function addComment(
  customer: Customer,
  input: { orderId: string; body: string; tag: Tag; author: string; createdAt: string },
): Customer {
  const body = input.body.trim()
  if (!body) return customer
  if (!customer.orders.some((o) => o.id === input.orderId)) return customer
  const comment: OrderComment = {
    id: `c-${customer.id}-${customer.comments.length + 1}-${input.createdAt}`,
    orderId: input.orderId,
    body,
    tag: input.tag,
    author: input.author,
    createdAt: input.createdAt,
    pinned: false,
  }
  return { ...customer, comments: [...customer.comments, comment] }
}
