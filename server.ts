import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { QuoteRequest, JobApplication, ContactMessage, SystemAnalytics } from './src/types';

const app = express();
const PORT = 3000;
const DB_PATH = path.join(process.cwd(), 'polaris_db.json');

app.use(express.json({ limit: '10mb' }));

// Serve static assets from root 'assets' folder
app.use('/assets', express.static(path.join(process.cwd(), 'assets')));

// Set secure response headers manually (lightweight alternative to Helmet)
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Seed data generators and DB initializers
interface DbSchema {
  quotes: QuoteRequest[];
  applications: JobApplication[];
  messages: ContactMessage[];
  settings: {
    maintenanceMode: boolean;
    adminEmail: string;
    emergencyBanner: string;
  };
}

const defaultDb: DbSchema = {
  quotes: [
    {
      id: 'quote-101',
      companyName: 'Sobeys Distribution Group',
      contactName: 'Luc Robitaille',
      email: 'luc.robitaille@sobeys-logistics.ca',
      phone: '+1 (514) 555-0922',
      originCity: 'Montreal, QC',
      destinationCity: 'Halifax, NS',
      shipmentType: 'Temperature Controlled (Reefer)',
      weight: '18500',
      dimensions: '48ft Reefer Trailer',
      pickupDate: '2026-07-20',
      deliveryDate: '2026-07-22',
      specialRequirements: 'Maintain continuous thermal logs at -18°C. Double-axle distribution required.',
      status: 'Reviewed',
      submittedAt: '2026-07-13T14:32:00Z'
    },
    {
      id: 'quote-102',
      companyName: 'Toyota Motor Manufacturing Canada',
      contactName: 'Emily Chen',
      email: 'e.chen@toyotacanada.co',
      phone: '+1 (519) 555-0187',
      originCity: 'Cambridge, ON',
      destinationCity: 'Detroit, MI (USA)',
      shipmentType: 'Full Truckload (FTL)',
      weight: '24000',
      dimensions: '53ft Dry Van',
      pickupDate: '2026-07-25',
      deliveryDate: '2026-07-26',
      specialRequirements: 'Just-in-time cross-border delivery. Certified FAST/C-TPAT carrier mandatory.',
      status: 'Pending',
      submittedAt: '2026-07-14T08:15:00Z'
    },
    {
      id: 'quote-103',
      companyName: 'CanShield Heavy Industries',
      contactName: 'Robert Vance',
      email: 'r.vance@canshield.ca',
      phone: '+1 (403) 555-0143',
      originCity: 'Edmonton, AB',
      destinationCity: 'Vancouver Port, BC',
      shipmentType: 'Specialized & Flatbed Freight',
      weight: '42000',
      dimensions: 'Oversized Oil Rig Assembly',
      pickupDate: '2026-08-01',
      deliveryDate: '2026-08-05',
      specialRequirements: 'Oversized transport permits and police escort coordination required. Dual double-drop trailer configuration.',
      status: 'Approved',
      submittedAt: '2026-07-12T11:04:00Z'
    }
  ],
  applications: [
    {
      id: 'app-501',
      jobId: 'job-1',
      jobTitle: 'Class 1 Long-Haul Driver (Cross-Border)',
      name: 'Jean-Pierre Beliveau',
      email: 'jp.beliveau79@gmail.com',
      phone: '+1 (514) 555-2345',
      coverLetter: 'Dear Hiring Committee, I have been driving commercial Class 1 trucks across Canada and the US Eastern seaboard for over 12 years with an absolute clean driving abstract. I hold active FAST and C-TPAT credentials and would love to join Polaris.',
      resumeName: 'JP_Beliveau_Resume_Class1.pdf',
      appliedAt: '2026-07-13T18:22:11Z',
      status: 'Shortlisted'
    },
    {
      id: 'app-502',
      jobId: 'job-2',
      jobTitle: 'Senior Logistics Analyst',
      name: 'Amara Patel',
      email: 'amara.patel@mcmastermail.ca',
      phone: '+1 (416) 555-9011',
      coverLetter: 'I am a certified PLog analyst with 4 years of experience optimizing regional retail corridors. I specialize in network design using Tableau, SQL, and linear programming algorithms.',
      resumeName: 'Amara_Patel_CV_Logistics.pdf',
      appliedAt: '2026-07-14T02:11:45Z',
      status: 'Pending'
    }
  ],
  messages: [
    {
      id: 'msg-201',
      name: 'Pierre-Luc Cloutier',
      email: 'pl.cloutier@quebecmetal.ca',
      phone: '+1 (418) 555-0182',
      company: 'Québec Métal Ltée',
      subject: 'Emergency Reefer Cargo Reroute Request',
      message: 'Hello, we have a critical reefer load currently departing Sorel-Tracy that requires immediate intermediate cross-docking in Mississauga due to a customer warehouse delay. Please contact our dispatch team ASAP.',
      submittedAt: '2026-07-13T23:55:00Z',
      status: 'In Progress'
    },
    {
      id: 'msg-202',
      name: 'Sarah O\'Connor',
      email: 'soconnor@atlanticfish.com',
      phone: '+1 (902) 555-0122',
      company: 'Atlantic Seafoods Co.',
      subject: 'Intermodal Container Pricing Query',
      message: 'Good morning, we are looking to establish a recurring weekly intermodal corridor from our cold facilities in Halifax to Vancouver starting September 2026. Who is the accounts manager we should discuss contracts with?',
      submittedAt: '2026-07-14T05:30:00Z',
      status: 'New'
    }
  ],
  settings: {
    maintenanceMode: false,
    adminEmail: 'ops-alerts@polarislogistics.ca',
    emergencyBanner: ''
  }
};

function readDb(): DbSchema {
  try {
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Failed to read database file, resetting to defaults:', err);
  }
  // Write default db if file not exists
  writeDb(defaultDb);
  return defaultDb;
}

function writeDb(data: DbSchema) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to write database file:', err);
  }
}

// REST API Endpoints

// Authentication API
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'polaris2026') {
    res.json({
      success: true,
      token: 'mock-jwt-token-polaris-admin-super',
      user: {
        username: 'admin',
        role: 'Admin',
        name: 'Chief Logistics Administrator'
      }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid enterprise credentials' });
  }
});

// Analytics API
app.get('/api/analytics', (req, res) => {
  const db = readDb();
  const analytics: SystemAnalytics = {
    totalQuotes: db.quotes.length,
    totalApplications: db.applications.length,
    totalMessages: db.messages.length,
    activeShipments: 142,
    totalFleetActive: 89,
    emissionsReducedKgs: 542900
  };
  res.json({ success: true, analytics });
});

// System Settings API
app.get('/api/settings', (req, res) => {
  const db = readDb();
  res.json({ success: true, settings: db.settings });
});

app.post('/api/settings', (req, res) => {
  const db = readDb();
  db.settings = { ...db.settings, ...req.body };
  writeDb(db);
  res.json({ success: true, settings: db.settings });
});

// Quote Requests APIs
app.get('/api/quotes', (req, res) => {
  const db = readDb();
  let quotes = [...db.quotes];

  // Simple sorting: newest first
  quotes.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());

  // Search filter
  const search = req.query.search as string;
  if (search) {
    const q = search.toLowerCase();
    quotes = quotes.filter(item =>
      item.companyName.toLowerCase().includes(q) ||
      item.contactName.toLowerCase().includes(q) ||
      item.originCity.toLowerCase().includes(q) ||
      item.destinationCity.toLowerCase().includes(q) ||
      item.shipmentType.toLowerCase().includes(q)
    );
  }

  res.json({ success: true, quotes });
});

app.post('/api/quotes', (req, res) => {
  const db = readDb();
  const newQuote: QuoteRequest = {
    id: `quote-${Math.floor(1000 + Math.random() * 9000)}`,
    companyName: req.body.companyName || 'Anonymous Company',
    contactName: req.body.contactName || 'Anonymous Contact',
    email: req.body.email || '',
    phone: req.body.phone || '',
    originCity: req.body.originCity || 'N/A',
    destinationCity: req.body.destinationCity || 'N/A',
    shipmentType: req.body.shipmentType || 'General Cargo',
    weight: req.body.weight || '0',
    dimensions: req.body.dimensions || 'N/A',
    pickupDate: req.body.pickupDate || '',
    deliveryDate: req.body.deliveryDate || '',
    specialRequirements: req.body.specialRequirements || '',
    status: 'Pending',
    submittedAt: new Date().toISOString()
  };

  db.quotes.unshift(newQuote);
  writeDb(db);
  res.status(201).json({ success: true, quote: newQuote });
});

app.put('/api/quotes/:id', (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const { status } = req.body;

  const quoteIndex = db.quotes.findIndex(q => q.id === id);
  if (quoteIndex !== -1) {
    db.quotes[quoteIndex].status = status;
    writeDb(db);
    res.json({ success: true, quote: db.quotes[quoteIndex] });
  } else {
    res.status(404).json({ success: false, message: 'Quote request not found' });
  }
});

// Career Applications APIs
app.get('/api/applications', (req, res) => {
  const db = readDb();
  res.json({ success: true, applications: db.applications });
});

app.post('/api/applications', (req, res) => {
  const db = readDb();
  const newApp: JobApplication = {
    id: `app-${Math.floor(1000 + Math.random() * 9000)}`,
    jobId: req.body.jobId || 'general',
    jobTitle: req.body.jobTitle || 'General Application',
    name: req.body.name || '',
    email: req.body.email || '',
    phone: req.body.phone || '',
    coverLetter: req.body.coverLetter || '',
    resumeName: req.body.resumeName || 'Resume_Document.pdf',
    appliedAt: new Date().toISOString(),
    status: 'Pending'
  };

  db.applications.unshift(newApp);
  writeDb(db);
  res.status(201).json({ success: true, application: newApp });
});

app.put('/api/applications/:id', (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const { status } = req.body;

  const appIndex = db.applications.findIndex(a => a.id === id);
  if (appIndex !== -1) {
    db.applications[appIndex].status = status;
    writeDb(db);
    res.json({ success: true, application: db.applications[appIndex] });
  } else {
    res.status(404).json({ success: false, message: 'Application not found' });
  }
});

// Contact Messages APIs
app.get('/api/messages', (req, res) => {
  const db = readDb();
  res.json({ success: true, messages: db.messages });
});

app.post('/api/messages', (req, res) => {
  const db = readDb();
  const newMsg: ContactMessage = {
    id: `msg-${Math.floor(1000 + Math.random() * 9000)}`,
    name: req.body.name || '',
    email: req.body.email || '',
    phone: req.body.phone || '',
    company: req.body.company || '',
    subject: req.body.subject || 'General Contact Inquiry',
    message: req.body.message || '',
    submittedAt: new Date().toISOString(),
    status: 'New'
  };

  db.messages.unshift(newMsg);
  writeDb(db);
  res.status(201).json({ success: true, message: newMsg });
});

app.put('/api/messages/:id', (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const { status } = req.body;

  const msgIndex = db.messages.findIndex(m => m.id === id);
  if (msgIndex !== -1) {
    db.messages[msgIndex].status = status;
    writeDb(db);
    res.json({ success: true, message: db.messages[msgIndex] });
  } else {
    res.status(404).json({ success: false, message: 'Message not found' });
  }
});

// Initialize Vite server for dev, or serve static assets for production
async function startServer() {
  // Serve files from root assets directory directly
  app.use('/assets', express.static(path.join(process.cwd(), 'assets')));

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
    console.log('Vite dev middleware attached.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Production static asset serving configured.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Polaris Enterprise Full-Stack Server booted on http://0.0.0.0:${PORT}`);
  });
}

startServer();
export default app;
