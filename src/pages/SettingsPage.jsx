import { useAuth } from '../contexts/AuthContext'
export default function SettingsPage() {
  const { user } = useAuth()
  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">Ajustes</h1><p className="text-sm text-text-secondary mt-1">Configuración de cuenta e integraciones</p></div>
      <div className="space-y-6">
        <div className="glass p-6"><h2 className="text-sm font-semibold text-text-primary mb-4">👤 Cuenta</h2><div className="space-y-4"><div><label className="block text-xs font-medium text-text-secondary mb-1.5">Email</label><input type="email" value={user?.email || ''} className="input-field max-w-md" disabled /></div><div><label className="block text-xs font-medium text-text-secondary mb-1.5">Plan</label><div className="flex items-center gap-3"><span className="badge badge-pro">PRO</span><span className="text-sm text-text-secondary">Triggers ilimitados + Stripe Links</span></div></div></div></div>
        <div className="glass p-6"><h2 className="text-sm font-semibold text-text-primary mb-4">🔑 Integraciones</h2><div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-xl bg-surface-primary border border-border-subtle"><div className="flex items-center gap-3"><span className="text-lg">📧</span><div><p className="text-sm text-text-primary font-medium">Resend</p><p className="text-xs text-text-muted">API de emails transaccionales</p></div></div><span className="badge badge-active">Conectado</span></div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-surface-primary border border-border-subtle"><div className="flex items-center gap-3"><span className="text-lg">💳</span><div><p className="text-sm text-text-primary font-medium">Stripe</p><p className="text-xs text-text-muted">Payment Links para checkout 1-click</p></div></div><button className="btn-secondary text-xs">Conectar</button></div>
        </div></div>
        <div className="glass p-6"><h2 className="text-sm font-semibold text-text-primary mb-4">💳 Planes</h2><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div className="p-5 rounded-xl bg-surface-primary border border-border-subtle"><h3 className="text-base font-bold text-text-primary mb-1">Free</h3><p className="text-2xl font-bold text-text-primary mb-3">$0<span className="text-sm font-normal text-text-muted">/mes</span></p><ul className="space-y-2 text-xs text-text-secondary"><li>✓ 1 campaña</li><li>✓ 100 triggers/mes</li><li>✓ Logs 7 días</li></ul></div><div className="p-5 rounded-xl bg-gradient-to-br from-prosoftom-red/10 to-prosoftom-navy/10 border border-prosoftom-red/20 relative"><span className="absolute top-3 right-3 badge badge-pro">Actual</span><h3 className="text-base font-bold text-text-primary mb-1">Pro</h3><p className="text-2xl font-bold text-text-primary mb-3">$49<span className="text-sm font-normal text-text-muted">/mes</span></p><ul className="space-y-2 text-xs text-text-secondary"><li>✓ Campañas ilimitadas</li><li>✓ Triggers ilimitados</li><li>✓ Stripe Payment Links</li><li>✓ Logs 90 días</li></ul></div></div></div>
      </div>
    </div>
  )
}
