import { useState } from 'react'
import { demoCampaigns } from '../lib/demoData'

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState(demoCampaigns)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name: '', email_subject: '', email_preview: '' })
  const [copied, setCopied] = useState(null)
  const [selected, setSelected] = useState(null)

  const handleCreate = () => {
    const id = `camp-${Date.now()}`
    const secret = `tiot_sk_live_${Math.random().toString(36).slice(2, 14)}`
    setCampaigns(prev => [...prev, { id, ...form, is_active: true, webhook_url: `https://api.triggeriot.com/v1/ping/${id}`, webhook_secret: secret, triggers_total: 0, triggers_today: 0, emails_sent: 0, emails_opened: 0, created_at: new Date().toISOString() }])
    setForm({ name: '', email_subject: '', email_preview: '' }); setShowModal(false)
  }

  const copyToClipboard = (text, id) => { navigator.clipboard.writeText(text); setCopied(id); setTimeout(() => setCopied(null), 2000) }

  return (
    <div className="stagger">
      <div className="flex items-center justify-between mb-8"><div><h1 className="text-2xl font-bold text-text-primary tracking-tight">Campañas</h1><p className="text-sm text-text-secondary mt-1">Gestiona tus endpoints webhook y emails de reposición</p></div><button onClick={() => setShowModal(true)} className="btn-primary text-sm">+ Nueva Campaña</button></div>

      <div className="space-y-4">
        {campaigns.map((c) => (
          <div key={c.id} className="glass p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className={`badge ${c.is_active ? 'badge-active' : 'badge-inactive'}`}>{c.is_active ? '🟢 Activa' : '⏸️ Pausada'}</span>
                <h3 className="text-base font-bold text-text-primary">{c.name}</h3>
              </div>
              <button onClick={() => setSelected(selected === c.id ? null : c.id)} className="btn-ghost text-xs">{selected === c.id ? '▲ Cerrar' : '▼ Detalles'}</button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              <div className="p-2 rounded-lg bg-surface-primary/50 text-center"><p className="text-lg font-bold text-text-primary">{c.triggers_total}</p><p className="text-[0.6rem] text-text-muted">Triggers</p></div>
              <div className="p-2 rounded-lg bg-surface-primary/50 text-center"><p className="text-lg font-bold text-text-primary">{c.triggers_today}</p><p className="text-[0.6rem] text-text-muted">Hoy</p></div>
              <div className="p-2 rounded-lg bg-surface-primary/50 text-center"><p className="text-lg font-bold text-text-primary">{c.emails_sent}</p><p className="text-[0.6rem] text-text-muted">Emails</p></div>
              <div className="p-2 rounded-lg bg-surface-primary/50 text-center"><p className="text-lg font-bold text-success">{c.emails_sent > 0 ? ((c.emails_opened / c.emails_sent) * 100).toFixed(0) : 0}%</p><p className="text-[0.6rem] text-text-muted">Open Rate</p></div>
            </div>

            {selected === c.id && (
              <div className="space-y-3 pt-3 border-t border-border-subtle animate-fade-in">
                <div>
                  <label className="block text-[0.65rem] text-text-muted uppercase tracking-wider mb-1">WEBHOOK URL (POST)</label>
                  <div className="flex gap-2"><code className="input-field text-xs font-mono flex-1 bg-surface-tertiary">{c.webhook_url}</code><button onClick={() => copyToClipboard(c.webhook_url, `url-${c.id}`)} className={`btn-secondary text-xs whitespace-nowrap ${copied === `url-${c.id}` ? 'bg-success/10 text-success' : ''}`}>{copied === `url-${c.id}` ? '✅' : '📋 Copiar'}</button></div>
                </div>
                <div>
                  <label className="block text-[0.65rem] text-text-muted uppercase tracking-wider mb-1">SECRET TOKEN</label>
                  <div className="flex gap-2"><code className="input-field text-xs font-mono flex-1 bg-surface-tertiary">{c.webhook_secret}</code><button onClick={() => copyToClipboard(c.webhook_secret, `key-${c.id}`)} className={`btn-secondary text-xs whitespace-nowrap ${copied === `key-${c.id}` ? 'bg-success/10 text-success' : ''}`}>{copied === `key-${c.id}` ? '✅' : '📋 Copiar'}</button></div>
                </div>
                <div className="p-3 rounded-xl bg-prosoftom-navy/5 border border-prosoftom-navy/15">
                  <p className="text-[0.65rem] text-text-muted uppercase mb-1">EJEMPLO cURL</p>
                  <code className="text-[0.65rem] text-prosoftom-red-light font-mono leading-relaxed block">
                    curl -X POST {c.webhook_url} \<br/>
                    &nbsp;&nbsp;-H "Authorization: Bearer {c.webhook_secret}" \<br/>
                    &nbsp;&nbsp;-H "Content-Type: application/json" \<br/>
                    &nbsp;&nbsp;-d '{'{'}\"device_id\": \"DEV-001\", \"level\": 10{'}'}'
                  </code>
                </div>
                <div>
                  <p className="text-[0.65rem] text-text-muted mb-1">EMAIL: {c.email_subject}</p>
                  <p className="text-xs text-text-secondary italic">{c.email_preview}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="glass p-8 w-full max-w-lg animate-fade-in-up">
            <h2 className="text-lg font-semibold text-text-primary mb-6">📡 Nueva Campaña IoT</h2>
            <div className="space-y-4">
              <div><label className="block text-xs font-medium text-text-secondary mb-1.5">Nombre de la campaña</label><input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="input-field" placeholder="Ej: Filtro Agua - Alerta 10%" /></div>
              <div><label className="block text-xs font-medium text-text-secondary mb-1.5">Asunto del email</label><input value={form.email_subject} onChange={(e) => setForm({...form, email_subject: e.target.value})} className="input-field" placeholder="Ej: Tu filtro necesita reemplazo" /></div>
              <div><label className="block text-xs font-medium text-text-secondary mb-1.5">Preview del email</label><input value={form.email_preview} onChange={(e) => setForm({...form, email_preview: e.target.value})} className="input-field" placeholder="Texto corto del preview..." /></div>
            </div>
            <div className="flex gap-3 mt-6"><button onClick={() => setShowModal(false)} className="btn-secondary flex-1 py-2.5">Cancelar</button><button onClick={handleCreate} disabled={!form.name} className="btn-primary flex-1 py-2.5 disabled:opacity-50">Crear Campaña</button></div>
          </div>
        </div>
      )}
    </div>
  )
}
