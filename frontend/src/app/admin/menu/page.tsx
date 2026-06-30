'use client';
/**
 * ember/frontend/src/app/admin/menu/page.tsx
 *
 * What's new vs original:
 *  - All CRUD calls go to the real API via menuApi (no mock data as fallback)
 *  - restaurantId read from the logged-in user's JWT payload (localStorage)
 *  - SSE listener: when another admin saves a dish, this page auto-refreshes
 *  - Toast notifications for success/error feedback
 *  - Loading + saving states so the UI doesn't feel broken during network calls
 */

import { useState, useEffect, useCallback } from 'react';
import { menuApi, sseApi } from '@/lib/api';
import styles from './page.module.css';

interface MenuItem {
  _id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  badge: string;
  isAvailable: boolean;
  emoji: string;
  restaurantId?: string;
}

interface Toast { id: number; msg: string; type: 'success' | 'error' }

const CATEGORIES = ['All', 'Appetizers', 'Mains', 'Cocktails', 'Desserts', 'Drinks'];
const BLANK: Partial<MenuItem> = {
  name: '', price: 0, category: 'Mains',
  description: '', badge: '', isAvailable: true, emoji: '🍽️',
};

/** Pull restaurantId from the stored JWT without a library */
function getRestaurantId(): string {
  if (typeof window === 'undefined') return '';
  try {
    const user = JSON.parse(localStorage.getItem('ember-user') || '{}');
    return user.restaurantId || user.restaurant || '';
  } catch { return ''; }
}

export default function AdminMenuPage() {
  const [items, setItems]               = useState<MenuItem[]>([]);
  const [loading, setLoading]           = useState(true);
  const [saving, setSaving]             = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch]             = useState('');
  const [showForm, setShowForm]         = useState(false);
  const [editing, setEditing]           = useState<Partial<MenuItem>>(BLANK);
  const [isNew, setIsNew]               = useState(true);
  const [toasts, setToasts]             = useState<Toast[]>([]);

  const restaurantId = getRestaurantId();

  const toast = (msg: string, type: 'success' | 'error' = 'success') => {
    const id = Date.now();
    setToasts(p => [...p, { id, msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
  };

  // ── Load menu ──────────────────────────────────────
  const loadMenu = useCallback(async () => {
    if (!restaurantId) return;
    try {
      const { data } = await menuApi.listAdmin(restaurantId);
      setItems(Array.isArray(data) ? data : []);
    } catch {
      toast('Failed to load menu items', 'error');
    } finally {
      setLoading(false);
    }
  }, [restaurantId]);

  useEffect(() => {
    loadMenu();

    // SSE — another admin saves a dish → refresh
    const close = sseApi.subscribe('menu', () => loadMenu());
    return close;
  }, [loadMenu]);

  // ── Derived state ──────────────────────────────────
  const filtered = items
    .filter(i => activeCategory === 'All' || i.category === activeCategory)
    .filter(i => !search || i.name.toLowerCase().includes(search.toLowerCase()));

  const openNew  = () => { setEditing({ ...BLANK }); setIsNew(true);  setShowForm(true); };
  const openEdit = (item: MenuItem) => { setEditing({ ...item }); setIsNew(false); setShowForm(true); };

  // ── Save (create or update) ────────────────────────
  const save = async () => {
    if (!editing.name?.trim() || !editing.price) {
      toast('Name and price are required', 'error');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        name:        editing.name,
        price:       editing.price,
        category:    editing.category || 'Mains',
        description: editing.description || '',
        badge:       editing.badge || '',
        emoji:       editing.emoji || '🍽️',
        isAvailable: editing.isAvailable ?? true,
      };

      if (isNew) {
        const { data } = await menuApi.addItem(restaurantId, payload);
        setItems(p => [data, ...p]);
        toast('Dish added and live on the user menu ✓');
      } else {
        const { data } = await menuApi.updateItem(restaurantId, editing._id!, payload);
        setItems(p => p.map(i => i._id === data._id ? data : i));
        toast('Changes saved ✓');
      }
      setShowForm(false);
      setEditing(BLANK);
    } catch (err: any) {
      toast(err?.response?.data?.message || 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  // ── Toggle availability ────────────────────────────
  const toggleAvailability = async (item: MenuItem) => {
    // Optimistic update
    setItems(p => p.map(i => i._id === item._id ? { ...i, isAvailable: !i.isAvailable } : i));
    try {
      await menuApi.updateItem(restaurantId, item._id, { isAvailable: !item.isAvailable });
      toast(`${item.name} is now ${item.isAvailable ? 'off' : 'live'}`);
    } catch {
      // Revert
      setItems(p => p.map(i => i._id === item._id ? { ...i, isAvailable: item.isAvailable } : i));
      toast('Toggle failed', 'error');
    }
  };

  // ── Soft-delete ────────────────────────────────────
  const deleteItem = async (item: MenuItem) => {
    if (!confirm(`Remove "${item.name}" from the menu?`)) return;
    setItems(p => p.filter(i => i._id !== item._id));
    try {
      await menuApi.deleteItem(restaurantId, item._id);
      toast(`"${item.name}" removed`);
    } catch {
      setItems(p => [...p, item]); // revert
      toast('Delete failed', 'error');
    }
  };

  // ── Render ─────────────────────────────────────────
  return (
    <div className={styles.page}>

      {/* TOASTS */}
      <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 2000, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {toasts.map(t => (
          <div key={t.id} style={{
            background: t.type === 'success' ? '#22c55e' : '#ef4444',
            color: '#fff', padding: '10px 18px', borderRadius: 8,
            fontSize: 13, fontWeight: 600, boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
            animation: 'slideIn 0.2s ease',
          }}>
            {t.msg}
          </div>
        ))}
      </div>

      {/* HEADER */}
      <div className={styles.header}>
        <div>
          <h1>Menu Management</h1>
          <p>
            {loading ? 'Loading…' : `${items.length} items · ${items.filter(i => i.isAvailable).length} live`}
          </p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>+ Add Dish</button>
      </div>

      {/* TOOLBAR */}
      <div className={styles.toolbar}>
        <div className={styles.catTabs}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`${styles.catTab} ${activeCategory === cat ? styles.catTabActive : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
              <span className={styles.catCount}>
                {cat === 'All' ? items.length : items.filter(i => i.category === cat).length}
              </span>
            </button>
          ))}
        </div>
        <div className={styles.searchBar}>
          <span>🔍</span>
          <input
            className={styles.searchInput}
            placeholder="Search items…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* GRID */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>Loading menu…</div>
      ) : (
        <div className={styles.grid}>
          {filtered.map(item => (
            <div
              key={item._id}
              className={`${styles.itemCard} ${!item.isAvailable ? styles.unavailable : ''}`}
            >
              <div className={styles.itemImg}>{item.emoji || '🍽️'}</div>
              {item.badge && <span className={styles.badge}>{item.badge}</span>}
              {!item.isAvailable && <span className={styles.offBadge}>OFF</span>}
              <div className={styles.itemBody}>
                <div className={styles.itemTop}>
                  <h4>{item.name}</h4>
                  <span className={styles.price}>${Number(item.price).toFixed(2)}</span>
                </div>
                <span className={styles.catLabel}>{item.category}</span>
                <p className={styles.desc}>{item.description}</p>
                <div className={styles.itemActions}>
                  <button className={styles.editBtn} onClick={() => openEdit(item)}>✏️ Edit</button>
                  <button
                    className={`${styles.toggleBtn} ${item.isAvailable ? styles.toggleOn : styles.toggleOff}`}
                    onClick={() => toggleAvailability(item)}
                  >
                    {item.isAvailable ? '✅ Live' : '⏸ Off'}
                  </button>
                  <button className={styles.deleteBtn} onClick={() => deleteItem(item)}>🗑️</button>
                </div>
              </div>
            </div>
          ))}

          {/* ADD CARD */}
          <div className={styles.addCard} onClick={openNew}>
            <div className={styles.addIcon}>+</div>
            <span>Add New Dish</span>
          </div>
        </div>
      )}

      {/* FORM MODAL */}
      {showForm && (
        <div className={styles.overlay} onClick={() => setShowForm(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <h2>{isNew ? 'Add New Dish' : 'Edit Dish'}</h2>
            <div className={styles.formGrid}>

              <div className={styles.field}>
                <label>Item Name *</label>
                <input
                  className="input-field"
                  placeholder="e.g. Crispy Calamari"
                  value={editing.name || ''}
                  onChange={e => setEditing(p => ({ ...p, name: e.target.value }))}
                />
              </div>

              <div className={styles.field}>
                <label>Price ($) *</label>
                <input
                  className="input-field"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="14.99"
                  value={editing.price || ''}
                  onChange={e => setEditing(p => ({ ...p, price: parseFloat(e.target.value) || 0 }))}
                />
              </div>

              <div className={styles.field}>
                <label>Category</label>
                <select
                  className="input-field"
                  value={editing.category || 'Mains'}
                  onChange={e => setEditing(p => ({ ...p, category: e.target.value }))}
                >
                  {CATEGORIES.filter(c => c !== 'All').map(c => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label>Badge</label>
                <input
                  className="input-field"
                  placeholder="e.g. Chef's Choice"
                  value={editing.badge || ''}
                  onChange={e => setEditing(p => ({ ...p, badge: e.target.value }))}
                />
              </div>

              <div className={styles.field} style={{ gridColumn: '1 / -1' }}>
                <label>Description</label>
                <textarea
                  className="input-field"
                  rows={3}
                  placeholder="Describe the dish…"
                  value={editing.description || ''}
                  onChange={e => setEditing(p => ({ ...p, description: e.target.value }))}
                  style={{ resize: 'none' }}
                />
              </div>

              <div className={styles.field}>
                <label>Emoji</label>
                <input
                  className="input-field"
                  placeholder="🍽️"
                  value={editing.emoji || ''}
                  onChange={e => setEditing(p => ({ ...p, emoji: e.target.value }))}
                />
              </div>

              <div className={styles.field} style={{ display: 'flex', alignItems: 'center', gap: 12, paddingTop: 24 }}>
                <label style={{ marginBottom: 0 }}>Available on menu</label>
                <button
                  className={`${styles.toggleBtn} ${editing.isAvailable ? styles.toggleOn : styles.toggleOff}`}
                  onClick={() => setEditing(p => ({ ...p, isAvailable: !p.isAvailable }))}
                  style={{ margin: 0 }}
                  type="button"
                >
                  {editing.isAvailable ? 'Yes' : 'No'}
                </button>
              </div>

            </div>
            <div className={styles.modalActions}>
              <button className="btn btn-outline" onClick={() => setShowForm(false)} disabled={saving}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={save} disabled={saving}>
                {saving ? 'Saving…' : isNew ? 'Add to Menu' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(20px); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </div>
  );
}