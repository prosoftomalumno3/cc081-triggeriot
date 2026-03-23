import { demoWebhookLogs, demoCampaigns } from '../lib/demoData'

export default function LogsPage() {
  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">Webhook Logs</h1><p className="text-sm text-text-secondary mt-1">Registro de todos los triggers recibidos</p></div>
      <div className="glass overflow-hidden">
        <table className="w-full text-xs">
          <thead><tr className="border-b border-border-default">
            <th className="text-left py-3 px-4 text-text-muted font-medium">Estado</th>
            <th className="text-left py-3 px-4 text-text-muted font-medium">Campaña</th>
            <th className="text-left py-3 px-4 text-text-muted font-medium">Dispositivo</th>
            <th className="text-left py-3 px-4 text-text-muted font-medium">Fecha</th>
            <th className="text-left py-3 px-4 text-text-muted font-medium">Error</th>
          </tr></thead>
          <tbody>
            {demoWebhookLogs.map((log) => {
              const camp = demoCampaigns.find(c => c.id === log.campaign_id)
              return (
                <tr key={log.id} className="border-b border-border-subtle hover:bg-surface-tertiary/50 transition-colors">
                  <td className="py-3 px-4"><span className={`inline-flex items-center gap-1.5 ${log.status === 'success' ? 'text-success' : 'text-danger'}`}><span className={`w-2 h-2 rounded-full ${log.status === 'success' ? 'bg-success' : 'bg-danger'}`} />{log.status === 'success' ? 'OK' : 'Error'}</span></td>
                  <td className="py-3 px-4 text-text-primary font-medium">{camp?.name || '-'}</td>
                  <td className="py-3 px-4 text-text-secondary font-mono">{log.device_id}</td>
                  <td className="py-3 px-4 text-text-muted">{new Date(log.created_at).toLocaleString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</td>
                  <td className="py-3 px-4 text-danger">{log.error || '-'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
