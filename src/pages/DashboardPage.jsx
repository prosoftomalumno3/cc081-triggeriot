import { demoStats, demoCampaigns, demoWebhookLogs } from '../lib/demoData'

export default function DashboardPage() {
  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">Dashboard</h1><p className="text-sm text-text-secondary mt-1">Monitoriza tus triggers IoT en tiempo real</p></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: '📡', label: 'Triggers totales', value: demoStats.totalTriggers.toLocaleString(), change: '+12%' },
          { icon: '⚡', label: 'Triggers hoy', value: demoStats.triggersToday },
          { icon: '📧', label: 'Emails enviados', value: demoStats.emailsSent.toLocaleString() },
          { icon: '📬', label: 'Open Rate', value: demoStats.openRate, change: '↑ Bueno' },
        ].map((s, i) => (
          <div key={i} className="glass glass-hover p-5">
            <div className="flex items-start justify-between mb-3"><span className="text-2xl">{s.icon}</span>{s.change && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-success/10 text-success">{s.change}</span>}</div>
            <p className="text-2xl font-bold text-text-primary tracking-tight">{s.value}</p>
            <p className="text-xs text-text-secondary mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass p-6">
          <h2 className="text-sm font-semibold text-text-primary mb-4">📡 Campañas activas</h2>
          <div className="space-y-3">
            {demoCampaigns.map((c) => (
              <div key={c.id} className="p-3 rounded-xl bg-surface-primary/50 border border-border-subtle">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-medium text-text-primary">{c.name}</h3>
                  <span className={`badge ${c.is_active ? 'badge-active' : 'badge-inactive'}`}>{c.is_active ? '🟢 Activa' : '⏸️ Pausada'}</span>
                </div>
                <div className="flex gap-4 text-xs text-text-muted mt-1">
                  <span>📡 {c.triggers_total} triggers</span>
                  <span>📧 {c.emails_sent} enviados</span>
                  <span>📬 {((c.emails_opened / c.emails_sent) * 100).toFixed(0)}% abiertos</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-6">
          <h2 className="text-sm font-semibold text-text-primary mb-4">📋 Últimos webhooks</h2>
          <div className="space-y-2">
            {demoWebhookLogs.slice(0, 5).map((log) => {
              const camp = demoCampaigns.find(c => c.id === log.campaign_id)
              return (
                <div key={log.id} className="p-3 rounded-lg bg-surface-primary/50 border border-border-subtle flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full ${log.status === 'success' ? 'bg-success' : 'bg-danger'}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-text-primary truncate">{camp?.name || 'Campaña'}</p>
                    <p className="text-[0.65rem] text-text-muted">{log.device_id} · {new Date(log.created_at).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  {log.error && <span className="text-[0.6rem] text-danger truncate max-w-[150px]">{log.error}</span>}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
