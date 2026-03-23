export const demoUser = { id: 'demo-001', email: 'demo@triggeriot.com', role: 'pro' }

export const demoCampaigns = [
  {
    id: 'camp-001', name: 'Filtro de Agua - Alerta 10%', is_active: true,
    webhook_url: 'https://api.triggeriot.com/v1/ping/camp_a7X9kL2',
    webhook_secret: 'tiot_sk_live_a7X9kL2mN4pQ8rS',
    email_subject: '💧 Tu filtro de agua necesita reemplazo',
    email_preview: 'Tu filtro está al 10%. Pide el repuesto con un clic.',
    triggers_total: 847, triggers_today: 23, emails_sent: 812, emails_opened: 634,
    created_at: '2026-02-15T10:00:00Z',
  },
  {
    id: 'camp-002', name: 'Cápsulas de Café - Stock Bajo', is_active: true,
    webhook_url: 'https://api.triggeriot.com/v1/ping/camp_bR5tK9p',
    webhook_secret: 'tiot_sk_live_bR5tK9pZ3wE7yU',
    email_subject: '☕ ¿Te quedan pocas cápsulas?',
    email_preview: 'Tu cafetera detectó que quedan pocas cápsulas.',
    triggers_total: 1243, triggers_today: 45, emails_sent: 1198, emails_opened: 891,
    created_at: '2026-02-28T14:30:00Z',
  },
  {
    id: 'camp-003', name: 'Purificador Aire - Cambio de Filtro HEPA', is_active: false,
    webhook_url: 'https://api.triggeriot.com/v1/ping/camp_cW8nM1x',
    webhook_secret: 'tiot_sk_live_cW8nM1xH6jL0qA',
    email_subject: '🌬️ Es hora de cambiar tu filtro HEPA',
    email_preview: 'Tu purificador ha procesado 2000 horas.',
    triggers_total: 156, triggers_today: 0, emails_sent: 142, emails_opened: 98,
    created_at: '2026-03-05T09:15:00Z',
  },
]

export const demoWebhookLogs = [
  { id: 'log-001', campaign_id: 'camp-001', device_id: 'DEV-F42A', status: 'success', created_at: '2026-03-20T11:42:00Z' },
  { id: 'log-002', campaign_id: 'camp-002', device_id: 'DEV-C18B', status: 'success', created_at: '2026-03-20T11:38:00Z' },
  { id: 'log-003', campaign_id: 'camp-001', device_id: 'DEV-F42A', status: 'error', error: 'Invalid payload: missing field "level"', created_at: '2026-03-20T11:35:00Z' },
  { id: 'log-004', campaign_id: 'camp-002', device_id: 'DEV-C29X', status: 'success', created_at: '2026-03-20T11:30:00Z' },
  { id: 'log-005', campaign_id: 'camp-001', device_id: 'DEV-F99Z', status: 'success', created_at: '2026-03-20T11:22:00Z' },
  { id: 'log-006', campaign_id: 'camp-002', device_id: 'DEV-C18B', status: 'error', error: 'Token expired', created_at: '2026-03-20T11:15:00Z' },
  { id: 'log-007', campaign_id: 'camp-003', device_id: 'DEV-A01P', status: 'success', created_at: '2026-03-19T22:10:00Z' },
]

export const demoStats = {
  totalTriggers: 2246, triggersToday: 68, emailsSent: 2152, openRate: '74.2%',
}
export const demoProjects = demoCampaigns
export const demoAnalytics = demoStats
