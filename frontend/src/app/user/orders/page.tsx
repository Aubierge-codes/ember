'use client';
import { useState } from 'react';
import styles from './page.module.css';
import { TruckIcon, StoreIcon, LockIcon, PlusIcon, MinusIcon } from '@/components/icons';

// Inline SVG food thumbnails (replacing emoji)
const ItemThumb = ({ type }: { type: string }) => {
  const thumbs: Record<string, JSX.Element> = {
    burger: (
      <svg viewBox="0 0 40 32" width="36" height="28" aria-hidden="true">
        <rect x="4" y="20" width="32" height="9" rx="4" fill="#c47a2b" />
        <rect x="6" y="16" width="28" height="6" rx="2" fill="#7bc67e" />
        <rect x="4" y="11" width="32" height="6" rx="2" fill="#e8a838" />
        <ellipse cx="20" cy="10" rx="16" ry="6" fill="#d9844a" />
      </svg>
    ),
    salad: (
      <svg viewBox="0 0 40 32" width="36" height="28" aria-hidden="true">
        <ellipse cx="20" cy="26" rx="16" ry="5" fill="#2d5a27" />
        <ellipse cx="20" cy="22" rx="16" ry="7" fill="#3d7a35" />
        <circle cx="14" cy="18" r="4" fill="#d44" opacity="0.8" />
        <circle cx="24" cy="16" r="5" fill="#5a9e4a" />
        <circle cx="18" cy="14" r="4" fill="#7bc67e" />
        <circle cx="26" cy="20" r="3" fill="#f0c040" opacity="0.9" />
      </svg>
    ),
    whiskey: (
      <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
        <rect x="10" y="10" width="20" height="26" rx="4" fill="rgba(200,140,60,0.6)" />
        <rect x="10" y="10" width="20" height="26" rx="4" stroke="#c8a060" strokeWidth="1.5" fill="none" />
        <rect x="10" y="10" width="20" height="12" rx="4" fill="rgba(180,120,40,0.5)" />
        <line x1="20" y1="6" x2="20" y2="10" stroke="#c8a060" strokeWidth="2" />
        <rect x="14" y="4" width="12" height="4" rx="2" fill="#c8a060" />
        <ellipse cx="20" cy="36" rx="10" ry="3" fill="rgba(200,140,60,0.3)" />
      </svg>
    ),
    fries: (
      <svg viewBox="0 0 40 36" width="36" height="32" aria-hidden="true">
        <path d="M8 30 L12 14 L18 14 L20 30Z" fill="#F4631E" />
        <path d="M14 30 L17 14 L23 14 L25 30Z" fill="#F4631E" />
        <path d="M20 30 L22 14 L28 14 L32 30Z" fill="#F4631E" />
        <rect x="6" y="28" width="28" height="6" rx="3" fill="#d44" />
        <rect x="8" y="10" width="6" height="6" rx="1" fill="#f0c840" />
        <rect x="16" y="8" width="6" height="8" rx="1" fill="#f0c840" />
        <rect x="24" y="10" width="6" height="6" rx="1" fill="#f0c840" />
      </svg>
    ),
    cake: (
      <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
        <rect x="6" y="22" width="28" height="14" rx="4" fill="#6b2d40" />
        <rect x="6" y="22" width="28" height="6" rx="2" fill="#8B3D52" />
        <path d="M4 30 Q10 26 16 30 Q22 26 28 30 Q34 26 40 30" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" />
        <ellipse cx="20" cy="22" rx="14" ry="4" fill="#7b3348" />
        <line x1="20" y1="10" x2="20" y2="20" stroke="#c8a060" strokeWidth="2" />
        <circle cx="20" cy="9" r="3" fill="#F4631E" />
      </svg>
    ),
  };
  return thumbs[type] ?? (
    <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
      <circle cx="20" cy="20" r="14" fill="var(--bg-hover)" />
    </svg>
  );
};

const ORDER_ITEMS = [
  { id: '1', name: 'Wagyu Beef Burger', desc: 'Caramelized onions, truffle aioli, aged cheddar', price: 28, qty: 1, thumb: 'burger' },
  { id: '2', name: 'Summer Harvest Salad', desc: 'Heirloom tomatoes, balsamic glaze, fresh basil', price: 18.5, qty: 1, thumb: 'salad' },
  { id: '3', name: 'Smoked Old Fashioned', desc: 'Bourbon, aromatic bitters, cedar smoke', price: 16, qty: 1, thumb: 'whiskey' },
];

const EXTRAS = [
  { name: 'Truffle Fries', price: 8, thumb: 'fries' },
  { name: 'Dessert Box', price: 14, thumb: 'cake' },
];

export default function OrdersPage() {
  const [items, setItems] = useState(ORDER_ITEMS);
  const [tab, setTab] = useState<'delivery' | 'pickup'>('delivery');
  const [promoCode, setPromoCode] = useState('');
  const [note, setNote] = useState('');

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const deliveryFee = tab === 'delivery' ? 3.5 : 0;
  const serviceFee = 2.5;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + serviceFee + tax;

  const updateQty = (id: string, delta: number) =>
    setItems((p) => p.map((i) => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter((i) => i.qty > 0));

  return (
    <div className={styles.page}>
      <div className={styles.left}>
        <div className={styles.header}>
          <h1>Your Order</h1>
          <span className={styles.badge}>{items.length} Items</span>
        </div>

        <div className={styles.items}>
          {items.map((item) => (
            <div key={item.id} className={styles.item}>
              <div className={styles.itemImg}>
                <ItemThumb type={item.thumb} />
              </div>
              <div className={styles.itemInfo}>
                <h4>{item.name}</h4>
                <p>{item.desc}</p>
                <div className={styles.qtyRow}>
                  <button className={styles.qtyBtn} onClick={() => updateQty(item.id, -1)}>
                    <MinusIcon size={12} />
                  </button>
                  <span>{item.qty}</span>
                  <button className={styles.qtyBtn} onClick={() => updateQty(item.id, 1)}>
                    <PlusIcon size={12} />
                  </button>
                </div>
              </div>
              <div className={styles.itemRight}>
                <span className={styles.price}>${(item.price * item.qty).toFixed(2)}</span>
                <button className={styles.removeBtn} onClick={() => setItems((p) => p.filter((i) => i.id !== item.id))}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.noteBox}>
          <label>Special Instructions</label>
          <textarea
            className="input-field"
            rows={3}
            placeholder="Allergies, preferences, or delivery notes…"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            style={{ resize: 'none' }}
          />
        </div>

        <div className={styles.extras}>
          <h3>Recommended Extras</h3>
          <div className={styles.extrasRow}>
            {EXTRAS.map((e) => (
              <div key={e.name} className={styles.extraCard}>
                <div className={styles.extraImg}>
                  <ItemThumb type={e.thumb} />
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{e.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--ember-orange)' }}>${e.price}</div>
                </div>
                <button className={styles.addExtra}>
                  <PlusIcon size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.summary}>
        {/* DELIVERY / PICKUP TOGGLE */}
        <div className={styles.tabRow}>
          <button className={`${styles.tabBtn} ${tab === 'delivery' ? styles.tabActive : ''}`} onClick={() => setTab('delivery')}>
            <TruckIcon size={14} /> Delivery
          </button>
          <button className={`${styles.tabBtn} ${tab === 'pickup' ? styles.tabActive : ''}`} onClick={() => setTab('pickup')}>
            <StoreIcon size={14} /> Pickup
          </button>
        </div>

        {/* PRICE BREAKDOWN */}
        <div className={styles.breakdown}>
          {[
            { label: 'Subtotal', value: `$${subtotal.toFixed(2)}` },
            { label: 'Delivery Fee', value: deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}` },
            { label: 'Service Fee', value: `$${serviceFee.toFixed(2)}` },
            { label: 'Estimated Tax', value: `$${tax.toFixed(2)}` },
          ].map(({ label, value }) => (
            <div key={label} className={styles.breakRow}>
              <span>{label}</span>
              <span>{value}</span>
            </div>
          ))}
          <div className={`${styles.breakRow} ${styles.totalRow}`}>
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 15 }}>
          Proceed to Checkout
        </button>
        <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-muted)', marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
          <LockIcon size={11} /> Secure SSL-encrypted checkout
        </p>

        {/* PROMO */}
        <div className={styles.promoBox}>
          <input
            className="input-field"
            placeholder="Enter promo code"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            style={{ flex: 1 }}
          />
          <button className="btn btn-outline" style={{ padding: '10px 16px', fontSize: 13 }}>Apply</button>
        </div>
      </div>
    </div>
  );
}
