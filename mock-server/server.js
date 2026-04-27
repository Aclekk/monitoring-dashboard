const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const services = [
  {
    id: '1', name: 'API Gateway', version: 'v2.4.1', status: 'UP',
    lastHeartbeat: new Date().toISOString(), uptime: '99.98%', responseTime: 45,
    logs: [
      { timestamp: new Date().toISOString(), message: 'Gateway initialized successfully', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'SSL certificate renewed', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Rate limiter activated for IP 192.168.1.10', level: 'WARN' },
      { timestamp: new Date().toISOString(), message: 'Health check passed', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Traffic spike detected: 1200 req/s', level: 'WARN' },
    ]
  },
  {
    id: '2', name: 'Auth Service', version: 'v1.9.3', status: 'UP',
    lastHeartbeat: new Date().toISOString(), uptime: '99.95%', responseTime: 120,
    logs: [
      { timestamp: new Date().toISOString(), message: 'Auth service started', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'JWT secret rotated successfully', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Failed login attempt from 203.0.113.42', level: 'WARN' },
      { timestamp: new Date().toISOString(), message: 'Session cleanup completed', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'OAuth2 token issued for client_id: app-001', level: 'INFO' },
    ]
  },
  {
    id: '3', name: 'Payment Service', version: 'v3.1.0', status: 'WARNING',
    lastHeartbeat: new Date().toISOString(), uptime: '98.72%', responseTime: 850,
    logs: [
      { timestamp: new Date().toISOString(), message: 'Payment service online', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'High response time detected: 850ms', level: 'WARN' },
      { timestamp: new Date().toISOString(), message: 'DB connection pool near limit: 85/100', level: 'WARN' },
      { timestamp: new Date().toISOString(), message: 'Transaction #TXN-9821 processed', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Retry attempt 2/3 for transaction #TXN-9830', level: 'WARN' },
    ]
  },
  {
    id: '4', name: 'Notification Service', version: 'v1.2.5', status: 'DOWN',
    lastHeartbeat: new Date(Date.now() - 300000).toISOString(), uptime: '95.10%', responseTime: 0,
    logs: [
      { timestamp: new Date().toISOString(), message: 'Service crashed: Out of memory', level: 'ERROR' },
      { timestamp: new Date().toISOString(), message: 'Attempting restart... failed', level: 'ERROR' },
      { timestamp: new Date().toISOString(), message: 'Memory usage: 98%', level: 'ERROR' },
      { timestamp: new Date().toISOString(), message: 'Last successful ping: 5 minutes ago', level: 'WARN' },
      { timestamp: new Date().toISOString(), message: 'Alerting on-call engineer', level: 'ERROR' },
    ]
  },
  {
    id: '5', name: 'User Service', version: 'v2.0.1', status: 'UP',
    lastHeartbeat: new Date().toISOString(), uptime: '99.99%', responseTime: 67,
    logs: [
      { timestamp: new Date().toISOString(), message: 'User service healthy', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Cache warmed up: 10,000 entries', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'New user registered: ID #USR-4421', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Profile update processed', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Scheduled cleanup ran successfully', level: 'INFO' },
    ]
  },
  {
    id: '6', name: 'Inventory Service', version: 'v1.5.2', status: 'UP',
    lastHeartbeat: new Date().toISOString(), uptime: '99.80%', responseTime: 95,
    logs: [
      { timestamp: new Date().toISOString(), message: 'Inventory sync completed', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Stock alert: Item SKU-882 below threshold', level: 'WARN' },
      { timestamp: new Date().toISOString(), message: 'Batch update: 500 items processed', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Warehouse API connected', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Daily report generated', level: 'INFO' },
    ]
  },
  {
    id: '7', name: 'Analytics Engine', version: 'v4.0.0', status: 'WARNING',
    lastHeartbeat: new Date().toISOString(), uptime: '97.50%', responseTime: 1200,
    logs: [
      { timestamp: new Date().toISOString(), message: 'Analytics engine started', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Query timeout: report_daily_sales', level: 'WARN' },
      { timestamp: new Date().toISOString(), message: 'CPU usage at 78%', level: 'WARN' },
      { timestamp: new Date().toISOString(), message: 'Data pipeline delayed by 45s', level: 'WARN' },
      { timestamp: new Date().toISOString(), message: 'Aggregation job completed with warnings', level: 'WARN' },
    ]
  },
  {
    id: '8', name: 'File Storage', version: 'v2.2.0', status: 'UP',
    lastHeartbeat: new Date().toISOString(), uptime: '99.97%', responseTime: 30,
    logs: [
      { timestamp: new Date().toISOString(), message: 'Storage service online', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Disk usage: 62%', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'File uploaded: report_q1.pdf', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'CDN cache refreshed', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Backup completed successfully', level: 'INFO' },
    ]
  },
  {
    id: '9', name: 'Email Service', version: 'v1.1.0', status: 'DOWN',
    lastHeartbeat: new Date(Date.now() - 600000).toISOString(), uptime: '91.20%', responseTime: 0,
    logs: [
      { timestamp: new Date().toISOString(), message: 'SMTP connection refused', level: 'ERROR' },
      { timestamp: new Date().toISOString(), message: 'Queue backlog: 1,240 emails pending', level: 'ERROR' },
      { timestamp: new Date().toISOString(), message: 'Retry failed: max attempts reached', level: 'ERROR' },
      { timestamp: new Date().toISOString(), message: 'Fallback provider unavailable', level: 'ERROR' },
      { timestamp: new Date().toISOString(), message: 'Service marked as DOWN', level: 'ERROR' },
    ]
  },
  {
    id: '10', name: 'Search Service', version: 'v3.3.1', status: 'UP',
    lastHeartbeat: new Date().toISOString(), uptime: '99.90%', responseTime: 55,
    logs: [
      { timestamp: new Date().toISOString(), message: 'Elasticsearch cluster healthy', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Index rebuilt: products_v3', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Search latency avg: 55ms', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Synonym list updated', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: '2.1M documents indexed', level: 'INFO' },
    ]
  },
  {
    id: '11', name: 'Scheduler Service', version: 'v1.0.4', status: 'UP',
    lastHeartbeat: new Date().toISOString(), uptime: '99.85%', responseTime: 20,
    logs: [
      { timestamp: new Date().toISOString(), message: 'Cron jobs loaded: 24 active', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Job executed: send_weekly_digest', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Next scheduled: cleanup_temp_files in 30min', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Missed job recovered: db_backup', level: 'WARN' },
      { timestamp: new Date().toISOString(), message: 'All jobs running on schedule', level: 'INFO' },
    ]
  },
  {
    id: '12', name: 'Reporting Service', version: 'v2.1.3', status: 'WARNING',
    lastHeartbeat: new Date().toISOString(), uptime: '96.40%', responseTime: 980,
    logs: [
      { timestamp: new Date().toISOString(), message: 'Report generation started', level: 'INFO' },
      { timestamp: new Date().toISOString(), message: 'Slow query detected: monthly_summary', level: 'WARN' },
      { timestamp: new Date().toISOString(), message: 'PDF export timeout after 30s', level: 'WARN' },
      { timestamp: new Date().toISOString(), message: 'Retrying report generation...', level: 'WARN' },
      { timestamp: new Date().toISOString(), message: 'Report delivered with delay', level: 'WARN' },
    ]
  },
];

// Simulate random status changes every 15 seconds
const statuses = ['UP', 'DOWN', 'WARNING'];
setInterval(() => {
  const randomIndex = Math.floor(Math.random() * services.length);
  const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
  services[randomIndex].status = randomStatus;
  services[randomIndex].lastHeartbeat = new Date().toISOString();
  console.log(`[${new Date().toISOString()}] Status changed: ${services[randomIndex].name} → ${randomStatus}`);
}, 15000);

// GET all services
app.get('/api/services', (req, res) => {
  res.json(services);
});

// GET single service
app.get('/api/services/:id', (req, res) => {
  const service = services.find(s => s.id === req.params.id);
  if (!service) return res.status(404).json({ error: 'Service not found' });
  res.json(service);
});

// Simulate error endpoint
app.get('/api/error/500', (req, res) => {
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Mock server running at http://localhost:${PORT}`);
});