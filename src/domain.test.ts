import { describe, expect, it } from 'vitest'
import {
  addComment,
  aggregateComments,
  filterByTag,
  searchCustomers,
  summarize,
  togglePin,
} from './domain'
import { INITIAL_CUSTOMERS } from './data'

const elin = INITIAL_CUSTOMERS[0]

describe('aggregateComments', () => {
  it('collects comments from every order of the customer', () => {
    const all = aggregateComments(elin)
    expect(all).toHaveLength(elin.comments.length)
    expect(new Set(all.map((c) => c.orderId))).toEqual(
      new Set(['ORD-1042', 'ORD-0987', 'ORD-0911']),
    )
    // each aggregated comment carries its order summary
    expect(all.every((c) => c.order.id === c.orderId)).toBe(true)
  })

  it('surfaces pinned comments first, then newest first', () => {
    const all = aggregateComments(elin)
    expect(all[0].pinned).toBe(true)
    const unpinnedDates = all.filter((c) => !c.pinned).map((c) => c.createdAt)
    expect(unpinnedDates).toEqual([...unpinnedDates].sort().reverse())
  })
})

describe('filterByTag', () => {
  it('returns everything for "all" and only matching tags otherwise', () => {
    const all = aggregateComments(elin)
    expect(filterByTag(all, 'all')).toHaveLength(all.length)
    const fraud = filterByTag(all, 'fraud-watch')
    expect(fraud.length).toBeGreaterThan(0)
    expect(fraud.every((c) => c.tag === 'fraud-watch')).toBe(true)
    expect(filterByTag(all, 'vip')).toHaveLength(0)
  })
})

describe('togglePin', () => {
  it('flips pin state immutably', () => {
    const target = elin.comments.find((c) => !c.pinned)!
    const updated = togglePin(elin, target.id)
    expect(updated.comments.find((c) => c.id === target.id)?.pinned).toBe(true)
    expect(elin.comments.find((c) => c.id === target.id)?.pinned).toBe(false)
    const back = togglePin(updated, target.id)
    expect(back.comments.find((c) => c.id === target.id)?.pinned).toBe(false)
  })
})

describe('summarize', () => {
  it('reports totals, pinned count, fraud flag and last comment date', () => {
    const s = summarize(elin)
    expect(s.totalComments).toBe(elin.comments.length)
    expect(s.pinnedCount).toBe(1)
    expect(s.hasFraudWatch).toBe(true)
    expect(s.lastCommentDate).toBe('2026-11-30')
    expect(s.orderCount).toBe(3)
  })

  it('reports no fraud flag for a customer without fraud-watch comments', () => {
    expect(summarize(INITIAL_CUSTOMERS[1]).hasFraudWatch).toBe(false)
  })
})

describe('searchCustomers', () => {
  it('matches name, city and order id case-insensitively', () => {
    expect(searchCustomers(INITIAL_CUSTOMERS, 'elin')).toHaveLength(1)
    expect(searchCustomers(INITIAL_CUSTOMERS, 'MALMÖ')).toHaveLength(1)
    expect(searchCustomers(INITIAL_CUSTOMERS, 'ord-1042')).toHaveLength(1)
    expect(searchCustomers(INITIAL_CUSTOMERS, '')).toHaveLength(INITIAL_CUSTOMERS.length)
    expect(searchCustomers(INITIAL_CUSTOMERS, 'nobody')).toHaveLength(0)
  })
})

describe('addComment', () => {
  it('appends a trimmed comment to a known order and rejects invalid input', () => {
    const updated = addComment(elin, {
      orderId: 'ORD-1042',
      body: '  Called customer, identity confirmed.  ',
      tag: 'general',
      author: 'You (Demo)',
      createdAt: '2026-12-11',
    })
    expect(updated.comments).toHaveLength(elin.comments.length + 1)
    expect(updated.comments.at(-1)?.body).toBe('Called customer, identity confirmed.')
    expect(
      addComment(elin, { orderId: 'ORD-1042', body: '   ', tag: 'general', author: 'You', createdAt: '2026-12-11' }),
    ).toBe(elin)
    expect(
      addComment(elin, { orderId: 'ORD-9999', body: 'Hi', tag: 'general', author: 'You', createdAt: '2026-12-11' }),
    ).toBe(elin)
  })
})
