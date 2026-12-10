import { useMemo, useState } from 'react'
import {
  TAG_LABELS,
  addComment,
  aggregateComments,
  filterByTag,
  searchCustomers,
  summarize,
  togglePin,
  type AggregatedComment,
  type Customer,
  type Tag,
} from './domain'
import { INITIAL_CUSTOMERS } from './data'

const TAGS = Object.keys(TAG_LABELS) as Tag[]

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function App() {
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS)
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(INITIAL_CUSTOMERS[0].id)
  const [tagFilter, setTagFilter] = useState<Tag | 'all'>('all')
  const [openCommentId, setOpenCommentId] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const [draftTag, setDraftTag] = useState<Tag>('general')
  const [draftOrderId, setDraftOrderId] = useState('')
  const [announcement, setAnnouncement] = useState('')

  const visibleCustomers = useMemo(() => searchCustomers(customers, query), [customers, query])
  const selected = customers.find((c) => c.id === selectedId) ?? customers[0]
  const summary = summarize(selected)
  const timeline = filterByTag(aggregateComments(selected), tagFilter)
  const effectiveOrderId = draftOrderId || selected.orders[0]?.id || ''

  function selectCustomer(id: string) {
    setSelectedId(id)
    setTagFilter('all')
    setOpenCommentId(null)
    setDraftOrderId('')
    setDraft('')
  }

  function handlePin(comment: AggregatedComment) {
    setCustomers((prev) => prev.map((c) => (c.id === selected.id ? togglePin(c, comment.id) : c)))
    setAnnouncement(
      comment.pinned ? 'Comment unpinned.' : 'Comment pinned to the top of the overview.',
    )
  }

  function handleAdd(event: React.FormEvent) {
    event.preventDefault()
    if (!draft.trim()) return
    const today = new Date().toISOString().slice(0, 10)
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === selected.id
          ? addComment(c, {
              orderId: effectiveOrderId,
              body: draft,
              tag: draftTag,
              author: 'You (Demo agent)',
              createdAt: today,
            })
          : c,
      ),
    )
    setDraft('')
    setTagFilter('all')
    setAnnouncement(`Comment added to ${effectiveOrderId}. It is stored only in this demo session.`)
  }

  return (
    <div className="page">
      <a className="skip-link" href="#timeline-heading">
        Skip to comment timeline
      </a>

      <header className="topbar">
        <div>
          <p className="eyebrow">Merchant portal · Concept demo</p>
          <h1>Customer Comment Overview</h1>
          <p className="lede">
            Every internal order comment for one customer, in one place — no more opening each
            order to check what a colleague noted about suspected fraud, a delivery problem, or an
            address that needs verifying.
          </p>
        </div>
        <p className="concept-badge" role="note">
          Independent, unofficial concept by Danish Munawar. Not affiliated with or endorsed by
          Brink Commerce. Mock data only — no real customers or orders.
        </p>
      </header>

      <main className="layout">
        <section className="panel customers" aria-labelledby="customers-heading">
          <h2 id="customers-heading">Customers</h2>
          <label className="field">
            <span>Search by name, city, email or order ID</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Elin, Malmö, ORD-1042"
              autoComplete="off"
            />
          </label>
          <ul className="customer-list">
            {visibleCustomers.map((customer) => {
              const s = summarize(customer)
              const isSelected = customer.id === selected.id
              return (
                <li key={customer.id}>
                  <button
                    type="button"
                    className={isSelected ? 'customer-card selected' : 'customer-card'}
                    aria-pressed={isSelected}
                    onClick={() => selectCustomer(customer.id)}
                  >
                    <span className="customer-name">{customer.name}</span>
                    <span className="customer-meta">
                      {customer.city} · customer since {customer.since}
                    </span>
                    <span className="customer-meta">
                      {s.orderCount} orders · {s.totalComments} comments
                      {s.pinnedCount > 0 ? ` · ${s.pinnedCount} pinned` : ''}
                    </span>
                    {s.hasFraudWatch && <span className="flag flag-fraud">⚠ Fraud watch</span>}
                  </button>
                </li>
              )
            })}
          </ul>
          {visibleCustomers.length === 0 && (
            <p className="empty">No customers match “{query}”. Try a name, city or order ID.</p>
          )}
        </section>

        <section className="panel detail" aria-labelledby="detail-heading">
          <div className="detail-header">
            <div>
              <h2 id="detail-heading">{selected.name}</h2>
              <p className="customer-meta">
                {selected.email} · {selected.city} · customer since {selected.since}
              </p>
            </div>
            {summary.hasFraudWatch && (
              <p className="flag flag-fraud large" role="alert">
                ⚠ Fraud watch on this customer
              </p>
            )}
          </div>

          <dl className="summary-grid" aria-label="Comment summary">
            <div>
              <dt>Total comments</dt>
              <dd>{summary.totalComments}</dd>
            </div>
            <div>
              <dt>Pinned</dt>
              <dd>{summary.pinnedCount}</dd>
            </div>
            <div>
              <dt>Orders covered</dt>
              <dd>{summary.orderCount}</dd>
            </div>
            <div>
              <dt>Last comment</dt>
              <dd>{summary.lastCommentDate ? formatDate(summary.lastCommentDate) : '—'}</dd>
            </div>
          </dl>

          <div className="filters" role="group" aria-label="Filter comments by tag">
            <button
              type="button"
              aria-pressed={tagFilter === 'all'}
              className={tagFilter === 'all' ? 'chip active' : 'chip'}
              onClick={() => setTagFilter('all')}
            >
              All tags
            </button>
            {TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                aria-pressed={tagFilter === tag}
                className={tagFilter === tag ? `chip active tag-${tag}` : `chip tag-${tag}`}
                onClick={() => setTagFilter(tag)}
              >
                {TAG_LABELS[tag]}
              </button>
            ))}
          </div>

          <h3 id="timeline-heading" tabIndex={-1}>
            Comment timeline{' '}
            <span className="count">
              ({timeline.length} of {summary.totalComments})
            </span>
          </h3>
          <p className="hint">
            Pinned notes stay on top. Select a comment to see its order summary.
          </p>

          {timeline.length === 0 ? (
            <p className="empty">
              No {tagFilter === 'all' ? '' : `${TAG_LABELS[tagFilter]} `}comments for this
              customer yet.
            </p>
          ) : (
            <ol className="timeline">
              {timeline.map((comment) => {
                const open = openCommentId === comment.id
                return (
                  <li key={comment.id} className={comment.pinned ? 'comment pinned' : 'comment'}>
                    <div className="comment-head">
                      <span className={`tag tag-${comment.tag}`}>{TAG_LABELS[comment.tag]}</span>
                      {comment.pinned && <span className="pin-label">📌 Pinned</span>}
                      <time dateTime={comment.createdAt}>{formatDate(comment.createdAt)}</time>
                    </div>
                    <button
                      type="button"
                      className="comment-body"
                      aria-expanded={open}
                      aria-controls={`order-${comment.id}`}
                      onClick={() => setOpenCommentId(open ? null : comment.id)}
                    >
                      {comment.body}
                      <span className="comment-source">
                        {comment.author} · on {comment.orderId} · {open ? 'Hide' : 'View'} order
                        summary
                      </span>
                    </button>
                    {open && (
                      <div className="order-summary" id={`order-${comment.id}`}>
                        <h4>Order {comment.order.id}</h4>
                        <dl>
                          <div>
                            <dt>Placed</dt>
                            <dd>{formatDate(comment.order.placedAt)}</dd>
                          </div>
                          <div>
                            <dt>Status</dt>
                            <dd>{comment.order.status}</dd>
                          </div>
                          <div>
                            <dt>Total</dt>
                            <dd>{comment.order.total}</dd>
                          </div>
                          <div>
                            <dt>Channel</dt>
                            <dd>{comment.order.channel}</dd>
                          </div>
                          <div>
                            <dt>Items</dt>
                            <dd>{comment.order.items.join(', ')}</dd>
                          </div>
                        </dl>
                      </div>
                    )}
                    <button
                      type="button"
                      className="pin-button"
                      aria-pressed={comment.pinned}
                      onClick={() => handlePin(comment)}
                    >
                      {comment.pinned ? 'Unpin note' : 'Pin note'}
                    </button>
                  </li>
                )
              })}
            </ol>
          )}

          <form className="add-form" onSubmit={handleAdd}>
            <h3>Add an internal comment</h3>
            <p className="hint">Saved to local demo state only — nothing is sent anywhere.</p>
            <div className="form-row">
              <label className="field">
                <span>Order</span>
                <select
                  value={effectiveOrderId}
                  onChange={(e) => setDraftOrderId(e.target.value)}
                >
                  {selected.orders.map((order) => (
                    <option key={order.id} value={order.id}>
                      {order.id} · {formatDate(order.placedAt)} · {order.status}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Tag</span>
                <select value={draftTag} onChange={(e) => setDraftTag(e.target.value as Tag)}>
                  {TAGS.map((tag) => (
                    <option key={tag} value={tag}>
                      {TAG_LABELS[tag]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label className="field">
              <span>Comment</span>
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={3}
                placeholder="What should the next agent know about this customer?"
                required
              />
            </label>
            <button type="submit" className="primary" disabled={!draft.trim()}>
              Add comment
            </button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <p>
          Built by Danish Munawar as an independent concept responding to a public feature request
          for an improved order comment overview. All names, orders and comments are fictional
          mock data.
        </p>
      </footer>

      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  )
}
