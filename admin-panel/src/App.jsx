import React, { useEffect, useMemo, useRef, useState } from 'react';
import DOMPurify from 'dompurify';
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css';
import { apiDelete, apiGet, apiPost, apiPut, API_BASE_URL } from './api/client';

const MRN = {
  coral: '#F26A4A',
  coralDeep: '#D9532F',
  coralSoft: '#FBD7C8',
  cream: '#F5EFE6',
  card: '#FBF6EE',
  cardAlt: '#F1E9DC',
  ink: '#161311',
  inkSoft: '#3B342F',
  mute: '#8C8378',
  rule: 'rgba(22,19,17,0.08)',
  yellow: '#F5C24B',
  mint: '#9EC9A8',
  blush: '#F2C5B5',
  ok: '#3F8A57',
  font: 'Manrope, -apple-system, system-ui, sans-serif',
  mono: 'JetBrains Mono, ui-monospace, monospace'
};

const I = {
  home: 'M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1v-9z',
  layers: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 18l9 5 9-5',
  code: 'M9 8l-5 4 5 4M15 8l5 4-5 4M14 4l-4 16',
  edit: 'M4 20h4l11-11-4-4L4 16v4zM14 6l4 4',
  gear: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19 12l2-1-1-3-2 0-1-2 1-2-3-1-2 1-2-1-1-2-3 1 1 2-1 2-2 0-1 3 2 1-0 2-2 1 1 3 2 0 1 2-1 2 3 1 2-1 2 1 1 2 3-1-1-2 1-2 2 0 1-3-2-1 0-2 2-1z',
  search: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3',
  bell: 'M6 16V11a6 6 0 1112 0v5l1.5 2.5h-15L6 16zM10 21a2 2 0 004 0',
  plus: 'M12 5v14M5 12h14',
  refresh: 'M3 12a9 9 0 0115-6.7L21 8M21 3v5h-5M21 12a9 9 0 01-15 6.7L3 16M3 21v-5h5',
  play: 'M6 4l14 8-14 8V4z',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  arrowR: 'M5 12h14M13 6l6 6-6 6'
};

function Icon({ d, size = 18, sw = 1.8, fill = 'none', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} style={style}>
      <path d={d} stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function formatMinutes(total) {
  const minutes = Math.max(0, Math.round(Number(total) || 0));
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  if (hours > 0) {
    return `${hours}h ${String(remainder).padStart(2, '0')}m`;
  }
  return `${remainder}m`;
}

function AdminShell({ active, onNavigate, title, sub, children }) {
  const nav = [
    { id: 'dash', label: 'Dashboard', d: I.home },
    { id: 'modules', label: 'Modules', d: I.layers },
    { id: 'lessons', label: 'Lessons', d: I.code },
    { id: 'content', label: 'App content', d: I.edit },
    { id: 'settings', label: 'Settings', d: I.gear }
  ];

  return (
    <div
      style={{
        width: 1180,
        height: 760,
        background: MRN.cream,
        color: MRN.ink,
        fontFamily: MRN.font,
        display: 'flex',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          width: 232,
          background: MRN.ink,
          color: '#fff',
          padding: '20px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 6
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 8px 18px' }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: MRN.coral,
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: MRN.mono,
              fontWeight: 800
            }}
          >
            {'<>'}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: -0.2 }}>Master RN</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>Admin panel</div>
          </div>
        </div>
        {nav.map((item) => {
          const isActive = item.id === active;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 12,
                background: isActive ? MRN.coral : 'transparent',
                color: isActive ? '#fff' : 'rgba(255,255,255,0.7)',
                fontSize: 13,
                fontWeight: 700,
                textAlign: 'left'
              }}
            >
              <Icon d={item.d} size={16} />
              {item.label}
            </button>
          );
        })}
        <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 6px' }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                background: MRN.coral,
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: 13
              }}
            >
              A
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>Admin</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>API: connected</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div
          style={{
            padding: '18px 28px',
            borderBottom: `1px solid ${MRN.rule}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: MRN.cream
          }}
        >
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.3 }}>{title}</div>
            {sub && (
              <div style={{ fontSize: 12, color: MRN.mute, fontWeight: 600, marginTop: 2 }}>{sub}</div>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 14px',
                borderRadius: 999,
                background: MRN.card,
                fontSize: 12,
                fontWeight: 600,
                color: MRN.mute,
                width: 260
              }}
            >
              <Icon d={I.search} size={14} /> Search modules, lessons...
            </div>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                background: MRN.card,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Icon d={I.bell} size={16} />
            </div>
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: '20px 28px' }}>{children}</div>
      </div>
    </div>
  );
}

function AdminDashboard({ modules, lessons, latestLessons, averageReadTime, health, onCheckHealth, onNavigate }) {
  const kpis = [
    { label: 'Modules', n: String(modules.length), delta: 'Live', col: MRN.coral },
    { label: 'Lessons', n: String(lessons.length), delta: 'Live', col: MRN.yellow },
    { label: 'Avg read time', n: `${averageReadTime}m`, delta: 'Across lessons', col: MRN.mint },
    { label: 'API health', n: health.code || '---', delta: health.message || 'Not checked', col: MRN.ink }
  ];

  return (
    <AdminShell
      active="dash"
      onNavigate={onNavigate}
      title="Dashboard"
      sub="Tuesday, May 12 - welcome back"
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {kpis.map((k) => (
          <div key={k.label} style={{ background: MRN.card, borderRadius: 18, padding: 16, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -16, right: -16, width: 70, height: 70, borderRadius: 35, background: k.col, opacity: 0.25 }} />
            <div style={{ fontSize: 11, fontWeight: 700, color: MRN.mute, letterSpacing: 0.4 }}>{k.label.toUpperCase()}</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: MRN.ink, marginTop: 4, letterSpacing: -0.6 }}>{k.n}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: MRN.inkSoft, marginTop: 4 }}>{k.delta}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16, marginTop: 16 }}>
        <div style={{ background: MRN.card, borderRadius: 22, padding: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Latest lessons</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: MRN.coralDeep }}>View all</div>
          </div>
          <table style={{ width: '100%', marginTop: 14, borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr style={{ color: MRN.mute, fontWeight: 700, textAlign: 'left' }}>
                <th style={{ padding: '8px 6px', fontWeight: 700 }}>TITLE</th>
                <th style={{ padding: '8px 6px', fontWeight: 700 }}>MODULE</th>
                <th style={{ padding: '8px 6px', fontWeight: 700 }}>TIME</th>
                <th style={{ padding: '8px 6px', fontWeight: 700, textAlign: 'right' }}>UPDATED</th>
              </tr>
            </thead>
            <tbody>
              {latestLessons.map((r, i) => (
                <tr key={`${r.title}-${i}`} style={{ borderTop: `1px solid ${MRN.rule}` }}>
                  <td style={{ padding: '12px 6px', fontWeight: 700, color: MRN.ink }}>{r.title}</td>
                  <td style={{ padding: '12px 6px', color: MRN.inkSoft, fontWeight: 600 }}>{r.moduleTitle}</td>
                  <td style={{ padding: '12px 6px', color: MRN.inkSoft, fontWeight: 600 }}>{r.readTime} min</td>
                  <td style={{ padding: '12px 6px', textAlign: 'right', color: MRN.mute, fontWeight: 600 }}>{r.updatedLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ background: MRN.ink, color: '#fff', borderRadius: 22, padding: 18, position: 'relative', overflow: 'hidden' }}>
            <svg viewBox="0 0 200 80" style={{ position: 'absolute', right: -10, top: -10, width: 180, height: 90, opacity: 0.55 }}>
              <circle cx="160" cy="20" r="28" fill={MRN.coral} />
              <path d="M0 60 Q 80 0 200 50" stroke={MRN.yellow} strokeWidth="1.2" fill="none" opacity="0.7" />
            </svg>
            <div style={{ position: 'relative' }}>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: 700, letterSpacing: 0.4 }}>API STATUS</div>
              <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>{health.message || 'Not checked'}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontWeight: 600, marginTop: 4 }}>{API_BASE_URL}/health</div>
              <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
                <button className="btn-primary" onClick={onCheckHealth}>Re-check</button>
                <div style={{ padding: '8px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.12)', color: '#fff', fontWeight: 800, fontSize: 12 }}>Open logs</div>
              </div>
            </div>
          </div>
          <div style={{ background: MRN.card, borderRadius: 22, padding: 18 }}>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Quick actions</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12 }}>
              {[['New module', I.plus], ['New lesson', I.edit], ['Sync content', I.refresh], ['Preview app', I.play]].map(([t, ic]) => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 14, background: MRN.cardAlt, fontSize: 12, fontWeight: 700 }}>
                  <Icon d={ic} size={14} /> {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

function AdminModules({
  modules,
  moduleStats,
  onNavigate,
  onCreate,
  onEdit,
  onDelete
}) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('order_index');

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = term
      ? modules.filter((m) => m.title.toLowerCase().includes(term))
      : [...modules];

    const sorted = [...list].sort((a, b) => {
      if (sortKey === 'title') return a.title.localeCompare(b.title);
      if (sortKey === 'lessons') return (moduleStats[b.id]?.count || 0) - (moduleStats[a.id]?.count || 0);
      if (sortKey === 'time') return (moduleStats[b.id]?.minutes || 0) - (moduleStats[a.id]?.minutes || 0);
      return (a.order_index || 0) - (b.order_index || 0);
    });

    return sorted;
  }, [modules, moduleStats, search, sortKey]);

  return (
    <AdminShell
      active="modules"
      onNavigate={onNavigate}
      title="Modules"
      sub={`${modules.length} modules - ${Object.keys(moduleStats).length} with lessons`}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {['All', 'Published', 'Draft', 'Archived'].map((t, i) => (
            <div
              key={t}
              style={{
                padding: '8px 14px',
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 700,
                background: i === 0 ? MRN.ink : MRN.card,
                color: i === 0 ? '#fff' : MRN.inkSoft
              }}
            >
              {t}
            </div>
          ))}
          <input
            className="input"
            style={{ width: 220, padding: '8px 10px', fontSize: 12 }}
            placeholder="Search modules"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="input"
            style={{ width: 160, padding: '8px 10px', fontSize: 12 }}
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value)}
          >
            <option value="order_index">Sort by order</option>
            <option value="title">Sort by title</option>
            <option value="lessons">Sort by lessons</option>
            <option value="time">Sort by time</option>
          </select>
        </div>
        <button
          onClick={onCreate}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            borderRadius: 999,
            background: MRN.coral,
            color: '#fff',
            fontWeight: 800,
            fontSize: 12
          }}
        >
          <Icon d={I.plus} size={14} sw={2.2} /> New module
        </button>
      </div>

      <div style={{ background: MRN.card, borderRadius: 18, overflow: 'hidden' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '70px 1fr 110px 90px 130px 140px 80px',
            gap: 12,
            padding: '12px 18px',
            fontSize: 11,
            fontWeight: 700,
            color: MRN.mute,
            letterSpacing: 0.3,
            background: MRN.cardAlt
          }}
        >
          <div>#</div>
          <div>TITLE</div>
          <div>LESSONS</div>
          <div>TIME</div>
          <div>PREREQ</div>
          <div>COLOR</div>
          <div></div>
        </div>
        {filtered.map((m, i) => {
          const stats = moduleStats[m.id] || { count: 0, minutes: 0 };
          return (
            <div
              key={m.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '70px 1fr 110px 90px 130px 140px 80px',
                gap: 12,
                padding: '14px 18px',
                alignItems: 'center',
                borderTop: i === 0 ? 'none' : `1px solid ${MRN.rule}`
              }}
            >
              <div style={{ fontFamily: MRN.mono, fontWeight: 700, color: MRN.coralDeep, fontSize: 12 }}>{String(m.order_index || 0).padStart(2, '0')}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: MRN.ink }}>{m.title}</div>
                <div style={{ fontSize: 11, color: MRN.mute, fontWeight: 600, marginTop: 1 }}>{m.description || 'No description'}</div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: MRN.inkSoft }}>{stats.count}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: MRN.inkSoft }}>{formatMinutes(stats.minutes)}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: MRN.inkSoft }}>{m.prerequisites || '-'}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 18, height: 18, borderRadius: 4, background: m.background_color || MRN.cardAlt, border: `1px solid ${MRN.rule}` }} />
                <code style={{ fontSize: 11, color: MRN.mute, fontFamily: MRN.mono }}>{m.background_color || '#EAF2FF'}</code>
              </div>
              <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end', color: MRN.mute }}>
                <button
                  onClick={() => onEdit(m)}
                  style={{ width: 28, height: 28, borderRadius: 8, background: MRN.cardAlt, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Icon d={I.edit} size={13} />
                </button>
                <button
                  onClick={() => onDelete(m)}
                  style={{ width: 28, height: 28, borderRadius: 8, background: MRN.cardAlt, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Icon d={I.trash} size={13} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </AdminShell>
  );
}

function AdminModuleEdit({ moduleData, onNavigate, onSave, onCancel, onDelete }) {
  const [form, setForm] = useState(() => ({
    title: moduleData?.title || '',
    description: moduleData?.description || '',
    prerequisites: moduleData?.prerequisites || '',
    order_index: moduleData?.order_index ?? 0,
    icon: moduleData?.icon || 'book',
    background_color: moduleData?.background_color || MRN.coral,
    image_url: moduleData?.image_url || ''
  }));

  const isTitleValid = form.title.trim().length > 0;
  const isColorValid = /^#[0-9A-Fa-f]{6}$/.test(form.background_color);
  const isImageValid = !form.image_url || /^https?:\/\//.test(form.image_url);

  return (
    <AdminShell
      active="modules"
      onNavigate={onNavigate}
      title={moduleData?.id ? 'Edit module' : 'New module'}
      sub={`Modules - ${moduleData?.title || 'Untitled'}`}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
        <div style={{ background: MRN.card, borderRadius: 20, padding: 22 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: MRN.mute, letterSpacing: 0.4 }}>BASICS</div>
          <div style={{ marginTop: 12 }}>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: MRN.inkSoft, marginBottom: 6 }}>Title</div>
              <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: MRN.inkSoft, marginBottom: 6 }}>Description</div>
              <textarea
                className="textarea"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                style={{ minHeight: 84 }}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: MRN.inkSoft, marginBottom: 6 }}>Prerequisites</div>
                <input className="input" value={form.prerequisites} onChange={(e) => setForm({ ...form, prerequisites: e.target.value })} />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: MRN.inkSoft, marginBottom: 6 }}>Order index</div>
                <input
                  className="input"
                  value={form.order_index}
                  onChange={(e) => setForm({ ...form, order_index: e.target.value })}
                />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginTop: 12 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: MRN.inkSoft, marginBottom: 6 }}>Icon</div>
                <input className="input" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: MRN.inkSoft, marginBottom: 6 }}>Read time hint</div>
                <input
                  className="input"
                  value={formatMinutes(0)}
                  onChange={() => {}}
                  disabled
                  style={{ opacity: 0.6 }}
                />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: MRN.inkSoft, marginBottom: 6 }}>Background color</div>
                <div style={{ position: 'relative' }}>
                  <input className="input" value={form.background_color} onChange={(e) => setForm({ ...form, background_color: e.target.value })} style={{ paddingLeft: 36 }} />
                  <div style={{ position: 'absolute', left: 10, top: 10, width: 18, height: 18, borderRadius: 5, background: form.background_color, border: `1px solid ${MRN.rule}` }} />
                </div>
              </div>
            </div>
            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: MRN.inkSoft, marginBottom: 6 }}>Image URL</div>
              <input className="input" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 18, borderTop: `1px solid ${MRN.rule}`, paddingTop: 16 }}>
            <button className="btn-primary" onClick={() => onSave(form)}>Save changes</button>
            <button className="btn-ghost" onClick={onCancel}>Cancel</button>
            {moduleData?.id && (
              <button className="btn-danger" onClick={() => onDelete(moduleData)} style={{ marginLeft: 'auto', display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                <Icon d={I.trash} size={14} /> Delete module
              </button>
            )}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: MRN.mute, letterSpacing: 0.4, padding: '0 4px 8px' }}>LIVE PREVIEW (MOBILE)</div>
          <div style={{ background: MRN.card, borderRadius: 22, padding: 16 }}>
            <div style={{ background: form.background_color || MRN.coral, borderRadius: 18, padding: 16, color: '#fff', position: 'relative', overflow: 'hidden' }}>
              <svg viewBox="0 0 200 80" style={{ position: 'absolute', right: -10, top: -10, width: 160, height: 80, opacity: 0.5 }}>
                <circle cx="160" cy="20" r="28" fill={MRN.ink} />
                <path d="M0 60 Q 80 0 200 50" stroke="#fff" strokeWidth="1.2" fill="none" />
              </svg>
              <div style={{ fontSize: 11, fontWeight: 700, fontFamily: MRN.mono, letterSpacing: 1 }}>MODULE {String(form.order_index || 0).padStart(2, '0')}</div>
              <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.1 }}>{form.title || 'Untitled module'}</div>
              <div style={{ marginTop: 8, display: 'flex', gap: 6 }}>
                <div className="badge" style={{ background: 'rgba(255,255,255,0.25)', color: '#fff' }}>0 lessons</div>
                <div className="badge" style={{ background: 'rgba(255,255,255,0.25)', color: '#fff' }}>0m</div>
              </div>
            </div>
            <div style={{ fontSize: 11, fontWeight: 700, color: MRN.mute, marginTop: 12 }}>PREREQUISITES</div>
            <div style={{ marginTop: 6, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {(form.prerequisites || '').split(',').filter(Boolean).map((p) => (
                <div key={p} className="badge" style={{ background: MRN.cardAlt, color: MRN.ink }}>{p.trim()}</div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 12, background: MRN.card, borderRadius: 18, padding: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: MRN.mute }}>VALIDATION</div>
            <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: MRN.inkSoft }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ color: isTitleValid ? MRN.ok : MRN.coralDeep }}>●</span> Title present</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ color: isColorValid ? MRN.ok : MRN.coralDeep }}>●</span> Hex color valid (6-digit)</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ color: isImageValid ? MRN.ok : MRN.coralDeep }}>●</span> Image URL is http or https</div>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

function AdminLessons({ lessons, modules, onNavigate, onCreate, onEdit, onDelete }) {
  const moduleOrder = useMemo(() => {
    const map = new Map();
    modules.forEach((m) => map.set(m.id, m.order_index || 0));
    return map;
  }, [modules]);

  const sorted = useMemo(() => {
    return [...lessons].sort((a, b) => {
      const aOrder = moduleOrder.get(a.module_id) || 0;
      const bOrder = moduleOrder.get(b.module_id) || 0;
      if (aOrder !== bOrder) return aOrder - bOrder;
      return (a.lesson_order || 0) - (b.lesson_order || 0);
    });
  }, [lessons, moduleOrder]);

  return (
    <AdminShell
      active="lessons"
      onNavigate={onNavigate}
      title="Lessons"
      sub={`${lessons.length} lessons`}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ fontSize: 12, color: MRN.mute, fontWeight: 700 }}>Order by module and lesson order</div>
        <button
          onClick={onCreate}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            borderRadius: 999,
            background: MRN.coral,
            color: '#fff',
            fontWeight: 800,
            fontSize: 12
          }}
        >
          <Icon d={I.plus} size={14} sw={2.2} /> New lesson
        </button>
      </div>

      <div style={{ background: MRN.card, borderRadius: 18, overflow: 'hidden' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '80px 1.4fr 90px 90px 110px 80px',
            gap: 12,
            padding: '12px 18px',
            fontSize: 11,
            fontWeight: 700,
            color: MRN.mute,
            letterSpacing: 0.3,
            background: MRN.cardAlt
          }}
        >
          <div>MODULE</div>
          <div>TITLE</div>
          <div>TIME</div>
          <div>ORDER</div>
          <div>STATUS</div>
          <div></div>
        </div>
        {sorted.map((lesson, i) => (
          <div
            key={lesson.id}
            style={{
              display: 'grid',
              gridTemplateColumns: '80px 1.4fr 90px 90px 110px 80px',
              gap: 12,
              padding: '14px 18px',
              alignItems: 'center',
              borderTop: i === 0 ? 'none' : `1px solid ${MRN.rule}`
            }}
          >
            <div style={{ fontFamily: MRN.mono, fontWeight: 700, color: MRN.coralDeep, fontSize: 12 }}>{String(lesson.module_id).padStart(2, '0')}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: MRN.ink }}>{lesson.title}</div>
              <div style={{ fontSize: 11, color: MRN.mute, fontWeight: 600, marginTop: 1 }}>{lesson.moduleTitle || ''}</div>
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: MRN.inkSoft }}>{lesson.read_time}m</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: MRN.inkSoft }}>{lesson.lesson_order}</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: MRN.inkSoft }}>{lesson.status || 'Published'}</div>
            <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end', color: MRN.mute }}>
              <button
                onClick={() => onEdit(lesson)}
                style={{ width: 28, height: 28, borderRadius: 8, background: MRN.cardAlt, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Icon d={I.edit} size={13} />
              </button>
              <button
                onClick={() => onDelete(lesson)}
                style={{ width: 28, height: 28, borderRadius: 8, background: MRN.cardAlt, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Icon d={I.trash} size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}

function AdminLessonEditor({ lessonData, modules, onNavigate, onSave, onCancel, onDelete }) {
  const [html, setHtml] = useState(lessonData?.content || '<h2>Props and children</h2>');
  const [title, setTitle] = useState(lessonData?.title || '');
  const [moduleId, setModuleId] = useState(lessonData?.module_id || modules[0]?.id || '');
  const [readTime, setReadTime] = useState(lessonData?.read_time || 5);
  const [order, setOrder] = useState(lessonData?.lesson_order || 1);
  const [previewMode, setPreviewMode] = useState('Mobile');
  const previewRef = useRef(null);

  const sanitized = useMemo(() => DOMPurify.sanitize(html), [html]);

  useEffect(() => {
    if (!previewRef.current) return;
    const blocks = previewRef.current.querySelectorAll('pre code');
    blocks.forEach((block) => hljs.highlightElement(block));
  }, [sanitized, previewMode]);

  function appendTemplate(snippet) {
    setHtml((prev) => `${prev}\n${snippet}`);
  }

  const toolbar = [
    { label: 'H1', snippet: '<h1>Heading</h1>' },
    { label: 'H2', snippet: '<h2>Heading</h2>' },
    { label: 'H3', snippet: '<h3>Heading</h3>' },
    { label: 'B', snippet: '<strong>Bold text</strong>' },
    { label: 'I', snippet: '<em>Italic text</em>' },
    { label: 'List', snippet: '<ul>\n  <li>List item</li>\n</ul>' },
    { label: '1. List', snippet: '<ol>\n  <li>List item</li>\n</ol>' },
    { label: 'Code', snippet: '<pre><code class="language-js">\n// code\n</code></pre>' },
    { label: 'Quote', snippet: '<blockquote>Quote</blockquote>' },
    { label: 'Link', snippet: '<a href="https://">Link</a>' }
  ];

  const templates = [
    { label: 'Heading template', snippet: '<h2>Section title</h2>\n<p>Start writing here.</p>' },
    { label: 'Code template', snippet: '<h3>Example</h3>\n<pre><code class="language-js">\nconst value = 1;\n</code></pre>' },
    { label: 'Callout', snippet: '<div class="callout">Callout text</div>' }
  ];

  return (
    <AdminShell
      active="lessons"
      onNavigate={onNavigate}
      title="Lesson editor"
      sub={`${lessonData?.moduleTitle || 'Module'} - ${lessonData?.title || 'New lesson'}`}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, height: '100%', minHeight: 0 }}>
        <div style={{ background: MRN.card, borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: MRN.mute }}>TITLE</div>
              <input
                className="input"
                style={{ marginTop: 6 }}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Lesson title"
              />
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <select className="input" value={moduleId} onChange={(e) => setModuleId(e.target.value)}>
                {modules.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </select>
              <input
                className="input"
                style={{ width: 80 }}
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
              />
              <input
                className="input"
                style={{ width: 80 }}
                value={order}
                onChange={(e) => setOrder(e.target.value)}
              />
            </div>
          </div>

          <div style={{ marginTop: 14, display: 'flex', gap: 4, padding: 6, borderRadius: 12, background: MRN.cardAlt, alignItems: 'center', flexWrap: 'wrap' }}>
            {toolbar.map((t) => (
              <button
                key={t.label}
                onClick={() => appendTemplate(t.snippet)}
                style={{ padding: '6px 10px', borderRadius: 8, background: MRN.card, fontSize: 11, fontWeight: 800, color: MRN.inkSoft }}
              >
                {t.label}
              </button>
            ))}
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
              {templates.map((t) => (
                <button
                  key={t.label}
                  onClick={() => appendTemplate(t.snippet)}
                  style={{ padding: '6px 10px', borderRadius: 8, background: MRN.coralSoft, fontSize: 11, fontWeight: 800, color: MRN.coralDeep }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <textarea
            className="textarea"
            style={{ marginTop: 12, flex: 1, minHeight: 0, background: '#16110d', color: '#f5efe6', fontFamily: MRN.mono, fontSize: 11.5, lineHeight: 1.7 }}
            value={html}
            onChange={(e) => setHtml(e.target.value)}
          />

          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              className="btn-primary"
              onClick={() =>
                onSave({
                  ...lessonData,
                  title,
                  module_id: Number(moduleId),
                  read_time: Number(readTime),
                  lesson_order: Number(order),
                  content: html
                })
              }
            >
              Save lesson
            </button>
            <button className="btn-ghost" onClick={onCancel}>Save as draft</button>
            {lessonData?.id && (
              <button className="btn-danger" onClick={() => onDelete(lessonData)} style={{ marginLeft: 'auto' }}>
                Delete lesson
              </button>
            )}
          </div>
        </div>

        <div style={{ background: MRN.card, borderRadius: 20, padding: 18, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 15, fontWeight: 800 }}>Live preview</div>
            <div style={{ display: 'flex', gap: 4 }}>
              {['Mobile', 'Web', 'Raw'].map((t) => (
                <button
                  key={t}
                  onClick={() => setPreviewMode(t)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    fontSize: 11,
                    fontWeight: 800,
                    background: previewMode === t ? MRN.ink : MRN.cardAlt,
                    color: previewMode === t ? '#fff' : MRN.inkSoft
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 14, flex: 1, minHeight: 0, background: MRN.cardAlt, borderRadius: 16, padding: 18, overflow: 'hidden' }}>
            {previewMode === 'Raw' ? (
              <pre style={{ fontFamily: MRN.mono, fontSize: 11.5, color: MRN.ink }}>{html}</pre>
            ) : (
              <div ref={previewRef} dangerouslySetInnerHTML={{ __html: sanitized }} />
            )}
            <div style={{ marginTop: 14, fontSize: 11, color: MRN.mute, fontWeight: 700, letterSpacing: 0.3 }}>
              SANITIZED - DOMPURIFY - HIGHLIGHT.JS
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

function AdminContent({ content, onNavigate, onSave }) {
  const [form, setForm] = useState(() => ({
    welcome_title: content?.welcome_title || '',
    welcome_description: content?.welcome_description || '',
    motivation_text: content?.motivation_text || '',
    motivation_quote: content?.motivation_quote || ''
  }));

  return (
    <AdminShell active="content" onNavigate={onNavigate} title="App content" sub="Welcome and motivation copy">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16, maxWidth: 700 }}>
        <div style={{ background: MRN.card, borderRadius: 20, padding: 22 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: MRN.mute, letterSpacing: 0.4 }}>WELCOME</div>
          <div style={{ marginTop: 12 }}>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: MRN.inkSoft, marginBottom: 6 }}>Welcome title</div>
              <input className="input" value={form.welcome_title} onChange={(e) => setForm({ ...form, welcome_title: e.target.value })} />
            </div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: MRN.inkSoft, marginBottom: 6 }}>Welcome description</div>
              <textarea className="textarea" value={form.welcome_description} onChange={(e) => setForm({ ...form, welcome_description: e.target.value })} />
            </div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: MRN.inkSoft, marginBottom: 6 }}>Motivation text</div>
              <input className="input" value={form.motivation_text} onChange={(e) => setForm({ ...form, motivation_text: e.target.value })} />
            </div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: MRN.inkSoft, marginBottom: 6 }}>Motivation quote</div>
              <textarea className="textarea" value={form.motivation_quote} onChange={(e) => setForm({ ...form, motivation_quote: e.target.value })} />
            </div>
            <button className="btn-primary" onClick={() => onSave(form)}>Save content</button>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

function AdminSettings({ onNavigate, health, onCheckHealth }) {
  return (
    <AdminShell active="settings" onNavigate={onNavigate} title="Settings" sub="API health check">
      <div style={{ background: MRN.card, borderRadius: 22, padding: 18, maxWidth: 520 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: MRN.mute, letterSpacing: 0.4 }}>API HEALTH</div>
        <div style={{ marginTop: 10, fontSize: 18, fontWeight: 800 }}>{health.message || 'Not checked'}</div>
        <div style={{ marginTop: 6, fontSize: 12, color: MRN.mute }}>{API_BASE_URL}/health</div>
        <button className="btn-primary" style={{ marginTop: 12 }} onClick={onCheckHealth}>Check health</button>
      </div>
    </AdminShell>
  );
}

export default function App() {
  const [active, setActive] = useState('dash');
  const [modules, setModules] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [appContent, setAppContent] = useState(null);
  const [editingModule, setEditingModule] = useState(null);
  const [editingLesson, setEditingLesson] = useState(null);
  const [health, setHealth] = useState({ code: '', message: 'Not checked' });

  const moduleStats = useMemo(() => {
    const stats = {};
    lessons.forEach((lesson) => {
      const id = lesson.module_id;
      if (!stats[id]) {
        stats[id] = { count: 0, minutes: 0 };
      }
      stats[id].count += 1;
      stats[id].minutes += Number(lesson.read_time || 0);
    });
    return stats;
  }, [lessons]);

  const averageReadTime = useMemo(() => {
    if (!lessons.length) return 0;
    const total = lessons.reduce((sum, lesson) => sum + Number(lesson.read_time || 0), 0);
    return Math.round(total / lessons.length);
  }, [lessons]);

  const latestLessons = useMemo(() => {
    const sorted = [...lessons].sort((a, b) => (b.id || 0) - (a.id || 0));
    return sorted.slice(0, 5).map((lesson) => ({
      title: lesson.title,
      moduleTitle: lesson.moduleTitle || 'Module',
      readTime: lesson.read_time || 0,
      updatedLabel: 'Recent'
    }));
  }, [lessons]);

  async function loadModulesAndLessons() {
    try {
      const modRes = await apiGet('/api/modules');
      const modList = modRes.data || [];
      setModules(modList);

      const lessonBuckets = await Promise.all(
        modList.map((module) => apiGet(`/api/modules/${module.id}/lessons`))
      );

      const allLessons = [];
      lessonBuckets.forEach((bucket, index) => {
        const module = modList[index];
        const list = bucket.data || [];
        list.forEach((lesson) => {
          allLessons.push({ ...lesson, moduleTitle: module.title });
        });
      });

      setLessons(allLessons);
    } catch (err) {
      console.error(err);
    }
  }

  async function loadAppContent() {
    try {
      const res = await apiGet('/api/app-content');
      setAppContent(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadModulesAndLessons();
    loadAppContent();
  }, []);

  async function checkHealth() {
    try {
      const start = Date.now();
      const res = await apiGet('/health');
      const latency = Date.now() - start;
      setHealth({
        code: '200',
        message: `${res.message} - ${latency} ms`
      });
    } catch (err) {
      setHealth({ code: 'ERR', message: 'Health check failed' });
    }
  }

  async function saveModule(payload) {
    try {
      if (editingModule?.id) {
        await apiPut(`/api/modules/${editingModule.id}`, payload);
      } else {
        await apiPost('/api/modules', payload);
      }
      await loadModulesAndLessons();
      setEditingModule(null);
      setActive('modules');
    } catch (err) {
      console.error(err);
    }
  }

  async function deleteModule(module) {
    if (!module?.id) return;
    if (!window.confirm('Delete this module?')) return;
    try {
      await apiDelete(`/api/modules/${module.id}`);
      await loadModulesAndLessons();
    } catch (err) {
      console.error(err);
    }
  }

  async function saveLesson(payload) {
    try {
      if (editingLesson?.id) {
        await apiPut(`/api/lessons/${editingLesson.id}`, payload);
      } else {
        await apiPost('/api/lessons', payload);
      }
      await loadModulesAndLessons();
      setEditingLesson(null);
      setActive('lessons');
    } catch (err) {
      console.error(err);
    }
  }

  async function deleteLesson(lesson) {
    if (!lesson?.id) return;
    if (!window.confirm('Delete this lesson?')) return;
    try {
      await apiDelete(`/api/lessons/${lesson.id}`);
      await loadModulesAndLessons();
    } catch (err) {
      console.error(err);
    }
  }

  async function saveContent(payload) {
    try {
      await apiPut('/api/app-content', payload);
      await loadAppContent();
    } catch (err) {
      console.error(err);
    }
  }

  if (active === 'modules' && editingModule) {
    return (
      <AdminModuleEdit
        moduleData={editingModule}
        onNavigate={setActive}
        onSave={saveModule}
        onCancel={() => setEditingModule(null)}
        onDelete={deleteModule}
      />
    );
  }

  if (active === 'lessons' && editingLesson) {
    return (
      <AdminLessonEditor
        lessonData={editingLesson}
        modules={modules}
        onNavigate={setActive}
        onSave={saveLesson}
        onCancel={() => setEditingLesson(null)}
        onDelete={deleteLesson}
      />
    );
  }

  if (active === 'modules') {
    return (
      <AdminModules
        modules={modules}
        moduleStats={moduleStats}
        onNavigate={setActive}
        onCreate={() => setEditingModule({})}
        onEdit={setEditingModule}
        onDelete={deleteModule}
      />
    );
  }

  if (active === 'lessons') {
    return (
      <AdminLessons
        lessons={lessons}
        modules={modules}
        onNavigate={setActive}
        onCreate={() => setEditingLesson({})}
        onEdit={setEditingLesson}
        onDelete={deleteLesson}
      />
    );
  }

  if (active === 'content') {
    return <AdminContent content={appContent} onNavigate={setActive} onSave={saveContent} />;
  }

  if (active === 'settings') {
    return <AdminSettings onNavigate={setActive} health={health} onCheckHealth={checkHealth} />;
  }

  return (
    <AdminDashboard
      modules={modules}
      lessons={lessons}
      latestLessons={latestLessons}
      averageReadTime={averageReadTime}
      health={health}
      onCheckHealth={checkHealth}
      onNavigate={setActive}
    />
  );
}
