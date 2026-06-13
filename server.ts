import express from 'express';
import fs from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Ensure data folder exists for simple persistence
const DATA_DIR = path.join(__dirname, 'data');
const APPOINTMENTS_FILE = path.join(DATA_DIR, 'appointments.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const SERVICES_FILE = path.join(DATA_DIR, 'services.json');

// Pre-populated default Service Catalog Data
const DEFAULT_SERVICES = [
  {
    id: 'pms-basic',
    category: 'Periodic Maintenance',
    name: 'Basic General Service',
    description: 'Essential preventive maintenance. Includes engine oil replacement, oil filter check, fluid top-ups, spark plug clean, and standard 40-point vehicle checkup.',
    price: '₹600 - ₹1,200',
    duration: '2-3 Hours',
    icon: 'Wrench',
  },
  {
    id: 'pms-standard',
    category: 'Periodic Maintenance',
    name: 'Standard Engine Tune-up',
    description: 'In-depth engine health tuning & basic service. Air filter cleaning, cabin AC filter check, throttle body cleaning, battery health report, and brake pads polish.',
    price: '₹3,499 - ₹5,499',
    duration: '3-4 Hours',
    icon: 'Gauge',
  },
  {
    id: 'pms-comprehensive',
    category: 'Periodic Maintenance',
    name: 'Comprehensive Care Package',
    description: 'Full bumper-to-bumper premium package. Includes all engine diagnostics, wheel alignment and balancing, brake pad replacement/polish, fuel injector cleaning, and electrical systems check.',
    price: '₹6,999 - ₹9,999',
    duration: 'Full Day',
    icon: 'ShieldCheck',
  },
  {
    id: 'ac-gas-refill',
    category: 'AC & Climate',
    name: 'AC Gas Refill & Chill Service',
    description: 'Full sub-zero refrigerant level check and diagnostic report, leak path pressure tracing, evaporator coil foaming, and precision R134a direct gas refill.',
    price: '₹1,299 - ₹2,499',
    duration: '1.5-2 Hours',
    icon: 'Wind',
  },
  {
    id: 'ac-full',
    category: 'AC & Climate',
    name: 'Full Cabin AC System Overhaul',
    description: 'Complete cooling system flushing, internal duct foam sanitization, cabin micro-allergic filter replacement, condenser dirt clean, and full sub-zero refrigerant gas refill.',
    price: '₹3,999 - ₹6,499',
    duration: '3-4 Hours',
    icon: 'ThermometerSnowflake',
  },
  {
    id: 'brakes-pad',
    category: 'Brakes & Suspension',
    name: 'Premium Disc Brake Service',
    description: 'Restores high responsiveness stopping power. Brake shoe/pad cleaning & polish, caliper pin guide lubrication, brake fluid level flushing, and rotor lines inspection.',
    price: '₹1,499 - ₹2,799',
    duration: '1.5 Hours',
    icon: 'Disc',
  },
  {
    id: 'suspension-overhaul',
    category: 'Brakes & Suspension',
    name: 'Steering & Suspension Taut Overhaul',
    description: 'Redistribute smooth ride mechanics. Checks link-rods, ball-joints, shock absorber oil leakage, steering rack grease replacement, and silent-bush replacement.',
    price: '₹5,999 - ₹10,999',
    duration: '5-6 Hours',
    icon: 'Activity',
  },
  {
    id: 'polishing-work',
    category: 'Detailing & Aesthetics',
    name: 'High Gloss Compound Polish',
    description: 'Triple-stage machine-buffing query to remove bird drops, light scratches, oxidation, finished with premium synthetic carnauba wax sealing.',
    price: '₹2,999 - ₹4,999',
    duration: '3-4 Hours',
    icon: 'Sparkles',
  },
  {
    id: 'detail-interior',
    category: 'Detailing & Aesthetics',
    name: 'Elite Interior Deep Spa',
    description: 'Returns interior to showroom status. Complete carpet deep extraction shampooing, seat leather nourishment treatment, roof liner spot cleaning, door pads treatment, and UV dash glaze.',
    price: '₹2,499 - ₹3,999',
    duration: '4-5 Hours',
    icon: 'Sparkles',
  },
  {
    id: 'dent-paint-work',
    category: 'Denting & Painting',
    name: 'Elite Denting & Premium Spot Painting',
    description: 'Professional surface dent extraction, computerized color spectrometer match, and multi-layer clear-coat oven baking for factory quality restoration.',
    price: '₹2,499 - ₹4,999 per panel',
    duration: '24-48 Hours',
    icon: 'Paintbrush',
  },
];

async function ensureDataFiles() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  if (!existsSync(APPOINTMENTS_FILE)) {
    await fs.writeFile(APPOINTMENTS_FILE, JSON.stringify([]), 'utf-8');
  }
  if (!existsSync(INQUIRIES_FILE)) {
    await fs.writeFile(INQUIRIES_FILE, JSON.stringify([]), 'utf-8');
  }
  
  let needsRewrite = !existsSync(SERVICES_FILE);
  if (existsSync(SERVICES_FILE)) {
    try {
      const existing = await fs.readFile(SERVICES_FILE, 'utf-8');
      if (existing.includes('$') || existing.includes('1,999 - ₹3,499') || existing.includes('1,999')) {
        needsRewrite = true; // Auto-migrate catalog price from old ₹1,999 to new ₹600 - ₹1,200
      }
    } catch (e) {
      needsRewrite = true;
    }
  }

  if (needsRewrite) {
    await fs.writeFile(SERVICES_FILE, JSON.stringify(DEFAULT_SERVICES, null, 2), 'utf-8');
  }
}

// Helper to load dynamic services
async function loadServices(): Promise<typeof DEFAULT_SERVICES> {
  await ensureDataFiles();
  const data = await fs.readFile(SERVICES_FILE, 'utf-8');
  return JSON.parse(data || '[]');
}

// Helper to save dynamic services
async function saveServices(services: any[]): Promise<void> {
  await ensureDataFiles();
  await fs.writeFile(SERVICES_FILE, JSON.stringify(services, null, 2), 'utf-8');
}

// Lazy Gemini Initialization
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is missing');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Owners phone details
const OWNER_WHATSAPP = '9905843229'; // Dynamic direct messaging link number

// API ROUTES

// 1. Get Dynamic Service Catalog List
app.get('/api/catalog', async (req, res) => {
  try {
    const services = await loadServices();
    res.json(services);
  } catch (err) {
    console.error('Error loading service catalog:', err);
    res.status(500).json({ error: 'Failed to load catalog.' });
  }
});

// 2. Add Service
app.post('/api/catalog', async (req, res) => {
  try {
    const { name, category, description, price, duration, icon } = req.body;
    if (!name || !category || !description || !price || !duration) {
      return res.status(400).json({ error: 'Name, Category, Description, Price, and Duration are required.' });
    }

    const services = await loadServices();
    const newService = {
      id: `srv-${Date.now()}`,
      name,
      category,
      description,
      price,
      duration,
      icon: icon || 'Wrench'
    };

    services.push(newService);
    await saveServices(services);

    res.status(201).json({ success: true, service: newService });
  } catch (err) {
    console.error('Error adding service:', err);
    res.status(500).json({ error: 'Failed to add service.' });
  }
});

// 3. Edit / Update Service
app.put('/api/catalog/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, description, price, duration, icon } = req.body;
    if (!name || !category || !description || !price || !duration) {
      return res.status(400).json({ error: 'All fields are required for editing.' });
    }

    const services = await loadServices();
    const idx = services.findIndex(s => s.id === id);
    if (idx === -1) {
      return res.status(404).json({ error: 'Service not found.' });
    }

    services[idx] = {
      ...services[idx],
      name,
      category,
      description,
      price,
      duration,
      icon: icon || services[idx].icon || 'Wrench'
    };

    await saveServices(services);
    res.json({ success: true, service: services[idx] });
  } catch (err) {
    console.error('Error updating service:', err);
    res.status(500).json({ error: 'Failed to update service.' });
  }
});

// 4. Delete Service
app.delete('/api/catalog/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const services = await loadServices();
    const filtered = services.filter(s => s.id !== id);
    
    if (filtered.length === services.length) {
      return res.status(404).json({ error: 'Service not found.' });
    }

    await saveServices(filtered);
    res.json({ success: true, message: 'Service deleted successfully.' });
  } catch (err) {
    console.error('Error deleting service:', err);
    res.status(500).json({ error: 'Failed to delete service.' });
  }
});

// 5. Submit Inquiries
app.post('/api/inquiries', async (req, res) => {
  try {
    const { name, email, phone, brand, model, message } = req.body;
    if (!name || !phone || !message) {
      return res.status(400).json({ error: 'Name, Phone, and Message are required.' });
    }

    await ensureDataFiles();
    const inquiriesData = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    const inquiries = JSON.parse(inquiriesData || '[]');
    const newInquiry = {
      id: `inq-${Date.now()}`,
      name,
      email: email || '',
      phone,
      brand: brand || 'Not Specified',
      model: model || 'Not Specified',
      message,
      submittedAt: new Date().toISOString(),
    };

    inquiries.push(newInquiry);
    await fs.writeFile(INQUIRIES_FILE, JSON.stringify(inquiries, null, 2), 'utf-8');

    // Format WhatsApp Link for Customer to directly message the owner
    const waText = encodeURIComponent(
      `🔔 *NEW SUPREME CAR CARE INQUIRY*\n\n` +
      `👤 *Name:* ${name}\n` +
      `📞 *Phone:* ${phone}\n` +
      `📧 *Email:* ${email || 'N/A'}\n` +
      `🚗 *Vehicle:* ${brand} ${model}\n` +
      `📝 *Message:* ${message}\n\n` +
      `Sent via Supreme Car Care Platform.`
    );
    const waUrl = `https://wa.me/91${OWNER_WHATSAPP}?text=${waText}`;

    res.status(201).json({
      success: true,
      message: 'Inquiry registered successfully!',
      inquiry: newInquiry,
      whatsappUrl: waUrl,
    });
  } catch (err: any) {
    console.error('Error recording inquiry:', err);
    res.status(500).json({ error: 'Failed to record inquiry.' });
  }
});

// 6. Book Appointments
app.post('/api/appointments', async (req, res) => {
  try {
    const { name, phone, email, brand, model, serviceId, customService, date, time, description, branch } = req.body;
    if (!name || !phone || !brand || !model || !date || !time) {
      return res.status(400).json({ error: 'Required fields are missing: name, phone, brand, model, date, time.' });
    }

    await ensureDataFiles();
    const appointmentsData = await fs.readFile(APPOINTMENTS_FILE, 'utf-8');
    const appointments = JSON.parse(appointmentsData || '[]');

    const services = await loadServices();
    const selectedServiceObj = services.find(s => s.id === serviceId);
    const resolvedServiceName = selectedServiceObj ? selectedServiceObj.name : (customService || 'General Consultation');

    const resolvedBranch = branch || 'Purnea Head Office';

    const newAppointment = {
      id: `apt-${Date.now()}`,
      name,
      phone,
      email: email || '',
      brand,
      model,
      serviceId: serviceId || 'custom',
      serviceName: resolvedServiceName,
      date,
      time,
      description: description || '',
      branch: resolvedBranch,
      status: 'Pending Confirmation',
      createdAt: new Date().toISOString(),
    };

    appointments.push(newAppointment);
    await fs.writeFile(APPOINTMENTS_FILE, JSON.stringify(appointments, null, 2), 'utf-8');

    // Format WhatsApp Link to Owner's Number
    const waText = encodeURIComponent(
      `📅 *SUPREME CAR CARE - BRAND NEW APPOINTMENT*\n\n` +
      `👤 *Customer Name:* ${name}\n` +
      `📞 *Customer Phone:* ${phone}\n` +
      `📧 *Email:* ${email || 'N/A'}\n` +
      `🚗 *Car Brand/Model:* ${brand} - ${model}\n` +
      `🛠️ *Service Selected:* ${resolvedServiceName}\n` +
      `🏢 *Workshop Branch:* ${resolvedBranch}\n` +
      `📅 *Preferred Date:* ${date}\n` +
      `🕒 *Preferred Time:* ${time}\n` +
      `📝 *Notes/Symptom:* ${description || 'None'}\n\n` +
      `👉 _Please click to reply to customer/confirm order._`
    );
    const waUrl = `https://wa.me/91${OWNER_WHATSAPP}?text=${waText}`;

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully!',
      appointment: newAppointment,
      whatsappUrl: waUrl,
    });
  } catch (err: any) {
    console.error('Error creating appointment:', err);
    res.status(500).json({ error: 'Failed to book appointment.' });
  }
});

// 7. Get Current Appointments/Inquiries 
app.get('/api/appointments', async (req, res) => {
  try {
    await ensureDataFiles();
    const appointmentsData = await fs.readFile(APPOINTMENTS_FILE, 'utf-8');
    res.json(JSON.parse(appointmentsData || '[]'));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch appointments.' });
  }
});

app.get('/api/inquiries', async (req, res) => {
  try {
    await ensureDataFiles();
    const inquiriesData = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    res.json(JSON.parse(inquiriesData || '[]'));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch inquiries.' });
  }
});

// 8. Dynamic AI Advisor / Diagnostician using Gemini AI linked to actual current dynamic items
app.post('/api/diagnose', async (req, res) => {
  try {
    const { symptom, brand, model } = req.body;
    if (!symptom) {
      return res.status(400).json({ error: 'Symptom description is required.' });
    }

    let ai;
    try {
      ai = getGeminiClient();
    } catch (e: any) {
      return res.status(503).json({
        error: 'Gemini AI advisor is currently offline. Please configure GEMINI_API_KEY.',
        details: e.message
      });
    }

    const currentServices = await loadServices();
    const brandPrompt = brand ? `for a ${brand} ${model || ''}` : 'for a car';

    const prompt = `
      You are the Master AI Workshop Diagnostician at Supreme Car Care, a premier multi-brand car workshop.
      A customer is describing a vehicle symptom: "${symptom}" ${brandPrompt}.

      Review our database of currently active services in the workshop:
      ${JSON.stringify(currentServices, null, 2)}

      Please diagnose the issue and return a comprehensive service advice.
      Explain what might be wrong in plain, friendly, yet highly expert terms.
      Map their symptoms to one or more relevant services from our active catalog list by their exact "id" properties.
      If no precise service matches, suggest a custom general consultation or the closest category.
      Estimate the potential issue severity (Low, Medium, High) and provide a professional recommendation on safety.

      You must return the response in strict JSON format.

      Use this exact JSON Schema format:
      {
        "possibleCauses": ["string describing cause 1", "string describing cause 2"],
        "severity": "Low" | "Medium" | "High",
        "explanation": "Friendly expert explanation string...",
        "safetyWarning": "An important warning description if they keep driving the car...",
        "recommendedServiceIds": ["pms-basic", "etc"],
        "recommendedCustomAction": "String detailing custom service if not explicitly in IDs",
        "estimatedFixCost": "General ballpark estimation tag for multi-brand fitting (e.g. '$150 - $250')",
        "diagnosticDisclaimer": "Always include a standard automotive disclaimer."
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.7,
      },
    });

    const parsedData = JSON.parse(response.text || '{}');
    res.json(parsedData);

  } catch (err: any) {
    console.error('Error running AI consultation:', err);
    res.status(500).json({
      error: 'Failed to yield AI diagnosis. Please try again later.',
      explanation: 'Our expert mechanical advisor is busy diagnosing another vehicle, but you can book a direct physical checkup below!'
    });
  }
});


// Serve static files / Vite orchestration
const isProd = process.env.NODE_ENV === 'production';

if (isProd) {
  // Production: serve static output
  const distPath = path.join(__dirname, 'dist');
  app.use(express.static(distPath));
  
  // SPA wildcard handler
  app.get('*', (req, res, next) => {
    // Avoid capturing api routes
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
  });
} else {
  // Development: let Vite handle UI assets dynamically via middleware
  console.log('Injecting Vite dev server middleware...');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

// Ensure files are present before start
ensureDataFiles().then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Supreme Car Care Server is alive and running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Failed to prepare data directories:', err);
  process.exit(1);
});
