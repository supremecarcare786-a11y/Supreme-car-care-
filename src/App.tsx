import React, { useState, useEffect } from 'react';
import {
  Wrench,
  Gauge,
  ShieldCheck,
  Wind,
  Thermometer,
  Disc,
  Activity,
  Sparkles,
  Sun,
  Paintbrush,
  Laptop,
  Car,
  Calendar,
  Clock,
  Phone,
  AlertTriangle,
  CheckCircle,
  ChevronRight,
  Search,
  Plus,
  Edit2,
  Trash2,
  X,
  Info,
  Lock,
  MessageSquare,
  HelpCircle,
  Eye,
  ListFilter,
  User,
  Sliders,
  Database,
  Mail,
  MapPin
} from 'lucide-react';

// Definitions
interface Service {
  id: string;
  category: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  icon: string;
}

interface Appointment {
  id: string;
  name: string;
  phone: string;
  email: string;
  brand: string;
  model: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  description: string;
  status: string;
  createdAt: string;
  branch?: string;
}

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  brand: string;
  model: string;
  message: string;
  submittedAt: string;
}

interface DiagnosisResult {
  possibleCauses: string[];
  severity: 'Low' | 'Medium' | 'High';
  explanation: string;
  safetyWarning: string;
  recommendedServiceIds: string[];
  recommendedCustomAction?: string;
  estimatedFixCost: string;
  diagnosticDisclaimer: string;
}

const CAR_BRANDS = [
  {
    id: 'BMW',
    name: 'BMW',
    logo: (className = "w-6 h-6") => (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="2.5" fill="#0e1726" />
        <circle cx="50" cy="50" r="42" fill="#000000" />
        <path d="M50,50 L50,14 A36,36 0 0,1 86,50 Z" fill="#0066b2" />
        <path d="M50,50 L14,50 A36,36 0 0,1 50,14 Z" fill="#ffffff" />
        <path d="M50,50 L50,86 A36,36 0 0,1 14,50 Z" fill="#0066b2" />
        <path d="M50,50 L86,50 A36,36 0 0,1 50,86 Z" fill="#ffffff" />
        <circle cx="50" cy="50" r="36" stroke="#ffffff" strokeWidth="1" fill="none" />
        <text x="32" y="32" fill="#ffffff" fontSize="11" fontWeight="900" fontFamily="sans-serif">B</text>
        <text x="44" y="24" fill="#ffffff" fontSize="11" fontWeight="900" fontFamily="sans-serif">M</text>
        <text x="56" y="32" fill="#ffffff" fontSize="11" fontWeight="900" fontFamily="sans-serif">W</text>
      </svg>
    )
  },
  {
    id: 'Mahindra',
    name: 'Mahindra',
    logo: (className = "w-6 h-6") => (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 78 L42 25 L50 44 L58 25 L85 78 L72 78 L50 37 L28 78 Z" fill="currentColor" />
        <path d="M50 14 L60 34 L50 28 L40 34 Z" fill="currentColor" />
      </svg>
    )
  },
  {
    id: 'Maruti Suzuki',
    name: 'Maruti Suzuki',
    logo: (className = "w-6 h-6") => (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M28 18 C28 18 52 10 72 18 L76 20 C62 33 48 46 32 60 C52 60 67 60 82 60 C82 60 62 76 32 78 L24 76 C40 63 54 50 70 36 C50 36 37 36 28 36 L28 18 Z" fill="currentColor" />
        <text x="2" y="93" fill="currentColor" fontSize="11" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.2">MARUTI</text>
      </svg>
    )
  },
  {
    id: 'Nexa',
    name: 'Nexa',
    logo: (className = "w-6 h-6") => (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 6 L59 39 L92 48 L59 57 L50 90 L41 57 L8 48 L41 39 Z" fill="currentColor" />
        <circle cx="50" cy="48" r="11" fill="none" stroke="currentColor" strokeWidth="1" className="opacity-40" />
      </svg>
    )
  },
  {
    id: 'Tata',
    name: 'Tata',
    logo: (className = "w-6 h-6") => (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="4" fill="none" />
        <path d="M50 76 L50 30" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M30 35 C40 35 45 32 50 28 C55 32 60 35 70 35" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" fill="none" />
        <path d="M24 60 C36 44 43 40 50 40 C57 40 64 44 76 60" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" fill="none" />
      </svg>
    )
  },
  {
    id: 'Ford',
    name: 'Ford',
    logo: (className = "w-6 h-6") => (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="50" rx="46" ry="28" fill="#143275" stroke="currentColor" strokeWidth="2" />
        <ellipse cx="50" cy="50" rx="41" ry="23" fill="none" stroke="#ffffff" strokeWidth="1" />
        <text x="24" y="58" fill="#ffffff" fontSize="23" fontWeight="bold" fontStyle="italic" fontFamily="serif" letterSpacing="-1">Ford</text>
      </svg>
    )
  },
  {
    id: 'Renault',
    name: 'Renault',
    logo: (className = "w-6 h-6") => (
      <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 8 L84 50 L50 92 L16 50 Z" stroke="currentColor" strokeWidth="5.5" fill="none" strokeLinejoin="miter" />
        <path d="M50 26 L70 50 L50 74 L30 50 Z" stroke="currentColor" strokeWidth="4" fill="none" strokeLinejoin="miter" />
        <path d="M50 8 L50 92" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
      </svg>
    )
  }
];

const BrandSelector = ({ 
  value, 
  onChange 
}: { 
  value: string; 
  onChange: (val: string) => void; 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const currentBrand = CAR_BRANDS.find(b => b.id === value) || CAR_BRANDS[2]; // Defaults to Maruti Suzuki

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-sm cursor-pointer focus:outline-none focus:border-orange-500 font-semibold flex items-center justify-between text-slate-800 transition-all hover:bg-slate-50 shadow-sm"
      >
        <div className="flex items-center gap-2.5">
          <div className="text-orange-600 shrink-0">
            {currentBrand.logo("w-5 h-5")}
          </div>
          <span className="text-slate-800 font-semibold">{currentBrand.name}</span>
        </div>
        <svg className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-lg max-h-64 overflow-y-auto z-20 divide-y divide-slate-100 p-1">
            {CAR_BRANDS.map((br) => (
              <button
                key={br.id}
                type="button"
                onClick={() => {
                  onChange(br.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 text-xs font-semibold rounded-lg flex items-center justify-between transition-all ${
                  value === br.id 
                    ? 'bg-orange-600 text-white' 
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`shrink-0 ${value === br.id ? 'text-white' : 'text-orange-500'}`}>
                    {br.logo("w-5 h-5")}
                  </div>
                  <span>{br.name}</span>
                </div>
                {value === br.id && (
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default function App() {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<'home' | 'catalog' | 'booking' | 'advisor' | 'inquiries' | 'admin'>('home');

  // Application State
  const [services, setServices] = useState<Service[]>([]);
  const [appointmentsList, setAppointmentsList] = useState<Appointment[]>([]);
  const [inquiriesList, setInquiriesList] = useState<Inquiry[]>([]);

  // Search filter for Catalog
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Forms State
  // 1. Appointment Form
  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    email: '',
    brand: 'Maruti Suzuki',
    model: '',
    serviceId: '',
    customService: '',
    date: '',
    time: '09:00 AM',
    description: '',
    branch: 'Purnea Head Office',
  });

  // 2. General Inquiry Form
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    phone: '',
    email: '',
    brand: '',
    model: '',
    message: '',
  });

  // 3. AI Advisor / Diagnostician Form
  const [diagnoseInput, setDiagnoseInput] = useState('');
  const [diagnoseBrand, setDiagnoseBrand] = useState('Maruti Suzuki');
  const [diagnoseModel, setDiagnoseModel] = useState('');
  const [diagnoseLoading, setDiagnoseLoading] = useState(false);
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisResult | null>(null);
  const [diagnoseLoadingMsg, setDiagnoseLoadingMsg] = useState('');

  // 4. Admin CRUD Form
  const [adminPassword, setAdminPassword] = useState('');
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [serviceCrudMode, setServiceCrudMode] = useState<'create' | 'edit'>('create');
  const [selectedCrudId, setSelectedCrudId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState({
    name: '',
    category: 'Periodic Maintenance',
    description: '',
    price: '',
    duration: '',
    icon: 'Wrench',
  });

  // Status Modals
  const [bookingSuccessData, setBookingSuccessData] = useState<{
    whatsappUrl: string;
    appointment: Appointment;
  } | null>(null);

  const [inquirySuccessData, setInquirySuccessData] = useState<{
    whatsappUrl: string;
    inquiry: Inquiry;
  } | null>(null);

  const [errorMessage, setErrorMessage] = useState('');

  // Fetch initial active catalog data
  const fetchCatalog = async () => {
    try {
      const res = await fetch('/api/catalog');
      if (res.ok) {
        const data = await res.json();
        setServices(data);
      }
    } catch (e) {
      console.error('Failed to load services from API:', e);
    }
  };

  // Fetch appointments and inquiries for the admin workspace
  const fetchInquiriesAndAppointments = async () => {
    try {
      const resAppts = await fetch('/api/appointments');
      const resInqs = await fetch('/api/inquiries');

      if (resAppts.ok) {
        setAppointmentsList(await resAppts.json());
      }
      if (resInqs.ok) {
        setInquiriesList(await resInqs.json());
      }
    } catch (e) {
      console.error('Failed to fetch admin dashboard components:', e);
    }
  };

  useEffect(() => {
    fetchCatalog();
  }, []);

  useEffect(() => {
    if (isAdminUnlocked) {
      fetchInquiriesAndAppointments();
    }
  }, [isAdminUnlocked, activeTab]);

  // Handle Booking Submit
  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.phone || !bookingForm.model || !bookingForm.date) {
      alert('Please fill out all mandatory customer, vehicle, and scheduling fields.');
      return;
    }

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingForm),
      });

      const result = await response.json();
      if (response.ok) {
        setBookingSuccessData({
          whatsappUrl: result.whatsappUrl,
          appointment: result.appointment,
        });
        // Reset state
        setBookingForm({
          name: '',
          phone: '',
          email: '',
          brand: 'Maruti Suzuki',
          model: '',
          serviceId: '',
          customService: '',
          date: '',
          time: '09:00 AM',
          description: '',
          branch: 'Purnea Head Office',
        });
      } else {
        alert(result.error || 'Server rejected booking.');
      }
    } catch (err) {
      console.error(err);
      alert('Inability to contact online booking system. Please try again.');
    }
  };

  // Handle Inquiry Submit
  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryForm.name || !inquiryForm.phone || !inquiryForm.message) {
      alert('Please provide at least Name, Phone, and Inquiry description.');
      return;
    }

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiryForm),
      });

      const result = await response.json();
      if (response.ok) {
        setInquirySuccessData({
          whatsappUrl: result.whatsappUrl,
          inquiry: result.inquiry,
        });
        setInquiryForm({
          name: '',
          phone: '',
          email: '',
          brand: '',
          model: '',
          message: '',
        });
      } else {
        alert(result.error || 'Server rejected inquiry.');
      }
    } catch (err) {
      console.error(err);
      alert('Could not submit inquiry. Check network connectivity.');
    }
  };

  // Handle Diagnostician Query
  const handleAIAssessor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!diagnoseInput.trim()) return;

    setDiagnoseLoading(true);
    setDiagnosisResult(null);
    setErrorMessage('');

    // Reassuring load-state loops
    const phrases = [
      'Establishing digital OBD-II diagnostics link...',
      'Comparing customer symptoms with multi-brand database...',
      'Querying Gemini AI repair diagnostics supervisor...',
      'Mapping vehicle symptoms to dynamic catalog services...',
      'Calculating ballpark fix estimations and labor limits...',
    ];
    let count = 0;
    setDiagnoseLoadingMsg(phrases[0]);
    const loaderInterval = setInterval(() => {
      count++;
      if (count < phrases.length) {
        setDiagnoseLoadingMsg(phrases[count]);
      } else {
        setDiagnoseLoadingMsg('Formulating priority safety advisory...');
      }
    }, 2200);

    try {
      const response = await fetch('/api/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptom: diagnoseInput,
          brand: diagnoseBrand,
          model: diagnoseModel,
        }),
      });

      const output = await response.json();
      clearInterval(loaderInterval);

      if (response.ok) {
        setDiagnosisResult(output);
      } else {
        setErrorMessage(output.error || 'The diagnostic supervisor returned an issue.');
      }
    } catch (err) {
      clearInterval(loaderInterval);
      setErrorMessage('Could not establish contact with diagnostic intelligence module.');
    } finally {
      setDiagnoseLoading(false);
    }
  };

  // Pre-fill Appointment booking with dynamic choices
  const triggerPrefillBooking = (serviceId: string, customText = '') => {
    setBookingForm((prev) => ({
      ...prev,
      serviceId: serviceId,
      customService: customText,
    }));
    setActiveTab('booking');
  };

  // Admin Auth Unlock Handler
  const checkAdminUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    // Humble password for showcase / supreme owner
    if (adminPassword === 'supreme990' || adminPassword === 'owner') {
      setIsAdminUnlocked(true);
      fetchInquiriesAndAppointments();
    } else {
      alert('Unauthorized access credentials. Use "owner" or "supreme990" for mock admin dashboard access!');
    }
  };

  // ADMIN CRUD HANDLERS
  const triggerAddOrEditService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceForm.name || !serviceForm.description || !serviceForm.price || !serviceForm.duration) {
      alert('Complete all required service elements.');
      return;
    }

    try {
      const isEdit = serviceCrudMode === 'edit';
      const url = isEdit ? `/api/catalog/${selectedCrudId}` : '/api/catalog';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(serviceForm),
      });

      if (res.ok) {
        fetchCatalog();
        alert(`Service successfully ${isEdit ? 'updated' : 'created'} in workshop databases!`);
        // Reset form
        setServiceForm({
          name: '',
          category: 'Periodic Maintenance',
          description: '',
          price: '',
          duration: '',
          icon: 'Wrench',
        });
        setServiceCrudMode('create');
        setSelectedCrudId(null);
      } else {
        const errorData = await res.json();
        alert(errorData.error || 'Failed to update dynamic catalogue.');
      }
    } catch (err) {
      alert('Network failure connecting to dynamic catalogue administrator node.');
    }
  };

  const loadServiceForEdit = (srv: Service) => {
    setServiceCrudMode('edit');
    setSelectedCrudId(srv.id);
    setServiceForm({
      name: srv.name,
      category: srv.category,
      description: srv.description,
      price: srv.price,
      duration: srv.duration,
      icon: srv.icon || 'Wrench',
    });
  };

  const deleteServiceInCatalog = async (id: string) => {
    if (!confirm('Are you absolutely certain you wish to purge this service from the live customer catalog?')) return;

    try {
      const res = await fetch(`/api/catalog/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchCatalog();
        alert('Service removed successfully.');
      } else {
        alert('Failed to remove service.');
      }
    } catch (e) {
      alert('Inability to reach management endpoint to delete entry.');
    }
  };

  // Helpers to draw corresponding Icon elements
  const getIcon = (name: string, css = 'w-6 h-6 text-orange-600') => {
    switch (name) {
      case 'Wrench':
        return <Wrench className={css} />;
      case 'Gauge':
        return <Gauge className={css} />;
      case 'ShieldCheck':
        return <ShieldCheck className={css} />;
      case 'Wind':
        return <Wind className={css} />;
      case 'ThermometerSnowflake':
      case 'Thermometer':
        return <Thermometer className={css} />;
      case 'Disc':
        return <Disc className={css} />;
      case 'Activity':
        return <Activity className={css} />;
      case 'Sparkles':
        return <Sparkles className={css} />;
      case 'Sun':
        return <Sun className={css} />;
      case 'Paintbrush':
        return <Paintbrush className={css} />;
      default:
        return <Wrench className={css} />;
    }
  };

  // Filter dynamic services list
  const filteredServices = services.filter((srv) => {
    const matchesSearch =
      srv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      srv.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || srv.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const uniqueCategories = Array.from(new Set(services.map((s) => s.category)));

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col selection:bg-orange-500 selection:text-white antialiased">
      
      {/* 24-HOUR WORK RESILIENCE HEADER BANNER (Top Utilities Option) */}
      <div className="bg-orange-600 text-white py-1 px-4 text-xs font-bold flex justify-between items-center tracking-wide shrink-0">
        <div className="flex items-center gap-1.5 md:gap-4 flex-wrap">
          <span className="flex items-center gap-1"><Sliders className="w-3.5 h-3.5" /> Multi-Brand Calibration Center</span>
          <span className="hidden md:inline">•</span>
          <span className="flex items-center gap-1"><Database className="w-3.5 h-3.5" /> Live Cloud DB Synchronized</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-black text-[11px] animate-pulse">
            <span className="w-2.5 h-2.5 bg-green-400 rounded-full inline-block"></span>
            WORKSHOP INTAKE ACTIVE TODAY
          </span>
        </div>
      </div>

      {/* CORE NAVBAR (With Laptop & Car mechanical diagnostic badge) */}
      <nav className="bg-slate-950 text-white min-h-16 py-3 px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 border-b border-slate-900 shadow-xl shrink-0">
        
        {/* BRAND IDENTITY GROUP WITH LAPTOP + CAR DIAGNOSTIC EMBLEM */}
        <div className="flex items-center gap-3">
          {/* Custom SVG logo representing physical car diagnostic & computerized setup */}
          <div className="relative bg-orange-600 p-2 rounded-lg text-white shadow-lg flex items-center justify-center">
            <svg className="w-9 h-9" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M50 12 L56 22 A10 10 0 0 0 65 26 L75 22 L79 31 L71 38 A10 10 0 0 0 72 48 L79 53 L75 62 L65 58 A10 10 0 0 0 56 62 L50 71 L42 67 L45 58 A10 10 0 0 0 35 53 L25 57 L21 48 L29 42 A10 10 0 0 0 29 32 L21 28 L25 18 L35 22 A10 10 0 0 0 42 18 Z" 
                stroke="white" 
                strokeWidth="4" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="opacity-30 origin-center animate-[spin_20s_linear_infinite]" 
              />
              {/* Laptop Shell */}
              <rect x="24" y="52" width="52" height="6" rx="3" fill="white" />
              <line x1="36" y1="58" x2="64" y2="58" stroke="white" strokeWidth="5" strokeLinecap="round" />
              <rect x="30" y="24" width="40" height="28" rx="3" fill="#020617" stroke="white" strokeWidth="3" />
              {/* Car inside computer screen */}
              <path d="M35 44 H65 L62 39 C61 37 59 35 56 35 H44 C41 35 39 37 38 39 Z" fill="#F97316" />
              <circle cx="41" cy="45" r="3" fill="white" />
              <circle cx="59" cy="45" r="3" fill="white" />
              <rect x="45" y="40" width="10" height="2" rx="1" fill="white" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-black text-xl tracking-tight text-white leading-none">SUPREME CAR CARE</span>
            <span className="text-[10px] text-orange-400 tracking-wider uppercase font-semibold mt-1">Multi-Brand Workshop & Diagnostics</span>
          </div>
        </div>

        {/* INTERACTIVE NAVIGATION PATHWAYS */}
        <div className="flex gap-1 md:gap-4 text-xs md:text-sm font-semibold text-slate-300 overflow-x-auto max-w-full pb-2 md:pb-0 scrollbar-none">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === 'home' ? 'bg-orange-600 text-white font-bold shadow-md' : 'hover:text-orange-500'}`}
          >
            Home Overview
          </button>
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === 'catalog' ? 'bg-orange-600 text-white font-bold shadow-md' : 'hover:text-orange-500'}`}
          >
            Service Catalog
          </button>
          <button
            onClick={() => setActiveTab('booking')}
            className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === 'booking' ? 'bg-orange-600 text-white font-bold shadow-md' : 'hover:text-orange-500'}`}
          >
            Book Appointment
          </button>
          <button
            onClick={() => setActiveTab('advisor')}
            className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === 'advisor' ? 'bg-orange-600 text-white font-bold shadow-md' : 'hover:text-orange-500'}`}
          >
            AI Diagnostics
          </button>
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === 'inquiries' ? 'bg-orange-600 text-white font-bold shadow-md' : 'hover:text-orange-500'}`}
          >
            Symptom Consultation
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === 'admin' ? 'bg-orange-600 text-white font-bold shadow-md border border-orange-500' : 'hover:text-white hover:bg-slate-800'}`}
          >
            ⚙️ Admin Portal
          </button>
        </div>

        {/* OWNER HOTLINE METADATA FIELD */}
        <div className="hidden lg:flex items-center gap-2 text-xs font-bold px-4 py-2 bg-slate-900 rounded-full border border-slate-800 text-slate-300">
          <Phone className="w-3.5 h-3.5 text-orange-500" />
          <span>HELPLINE: 06454-242004 / +91 99058 43229</span>
        </div>
      </nav>

      {/* DETAILED WORKSPACE CONTENT VIEW */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 flex flex-col gap-8">
        
        {/* ==================== HOME TAB VIEW ==================== */}
        {activeTab === 'home' && (
          <div className="space-y-8 animate-fade-in">
            {/* Elegant Hero Banner */}
            <div className="relative bg-slate-900 text-white rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-600/20 via-slate-950/90 to-slate-950 opacity-95"></div>
              <div className="relative p-6 md:p-12 max-w-3xl space-y-4">
                <span className="inline-flex items-center gap-1 bg-orange-600/30 text-orange-400 text-xs px-3 py-1 rounded-full font-bold border border-orange-500/20 uppercase tracking-widest">
                  ★ Professional Grade Service Center
                </span>
                <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                  Premium Automotive Engineering <span className="text-orange-500">For Your Fine Vehicle.</span>
                </h1>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  Welcome to Supreme Car Care — India's premiere multi-brand high-tech automotive hub. 
                  We integrate sophisticated computerized diagnostics with world-class craftsmanship to provide 
                  unrivaled mechanical accuracy. Book your workshop bay dynamically and enjoy direct dealer-level support 
                  backed by real-time owner notifications.
                </p>
                <div className="flex gap-4 pt-4 flex-wrap">
                  <button
                    onClick={() => setActiveTab('booking')}
                    className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm px-6 py-3 rounded-xl transition-all shadow-lg shadow-orange-600/20 flex items-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" /> Schedule Physical Bay
                  </button>
                  <button
                    onClick={() => setActiveTab('advisor')}
                    className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all border border-slate-700 flex items-center gap-2 cursor-pointer"
                  >
                    <Laptop className="w-4 h-4 text-orange-500" /> Consult AI Advisor
                  </button>
                </div>
              </div>
            </div>

            {/* Live Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-lg text-orange-600">
                  <Wrench className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 text-base">Expert Mechanics</h3>
                  <p className="text-slate-500 text-xs mt-1">Multi-brand precision, calibrated instruments, and rigorous standards checkpoint inspection templates.</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                  <Laptop className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 text-base">Elite Diagnostics</h3>
                  <p className="text-slate-500 text-xs mt-1">Our system uses advanced Gemini AI to match mechanical car symptoms to actual dynamic repair blueprints instantly.</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-lg text-green-600">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 text-base">Owner Notification</h3>
                  <p className="text-slate-500 text-xs mt-1">All bookings trigger robust WhatsApp dispatch directly to Supreme Workshop Owner for immediate confirmation.</p>
                </div>
              </div>
            </div>

            {/* Popular Dynamic Showcase Highlights */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 md:p-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 md:gap-0">
                <div>
                  <h2 className="text-2xl font-black text-slate-800">Popular Quick Services</h2>
                  <p className="text-slate-500 text-sm mt-0.5">Explore popular workshop packages currently available for scheduling</p>
                </div>
                <button
                  onClick={() => setActiveTab('catalog')}
                  className="text-orange-600 font-bold hover:text-orange-700 text-sm flex items-center gap-1"
                >
                  View Full Catalog ({services.length} Total) &rarr;
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {services.slice(0, 3).map((srv) => (
                  <div
                    key={srv.id}
                    className="flex flex-col justify-between p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-orange-500/50 transition-all group"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] font-bold uppercase bg-slate-200 text-slate-700 py-0.5 px-2.5 rounded-full">
                          {srv.category}
                        </span>
                        {getIcon(srv.icon, 'w-5 h-5 text-orange-600')}
                      </div>
                      <h3 className="font-extrabold text-slate-850 text-sm tracking-tight">{srv.name}</h3>
                      <p className="text-slate-500 text-xs leading-relaxed mt-1 line-clamp-2">{srv.description}</p>
                    </div>
                    <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-200/60">
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase font-bold">Estimated Cost</span>
                        <span className="font-extrabold text-orange-600 text-sm">{srv.price}</span>
                      </div>
                      <button
                        onClick={() => triggerPrefillBooking(srv.id)}
                        className="bg-white hover:bg-orange-600 hover:text-white text-orange-600 border border-slate-200 text-xs font-bold py-1.5 px-3 rounded-lg transition-all"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Multi-Brand Logos & Info Box */}
            <div className="bg-slate-900 rounded-2xl p-6 md:p-8 text-white flex flex-col lg:flex-row justify-between items-center gap-8 border border-slate-800 shadow-xl">
              <div className="space-y-2 text-center lg:text-left">
                <h3 className="font-black text-xl text-orange-500">Full Multi-Brand Support</h3>
                <p className="text-slate-400 text-xs max-w-md">Our computerized OBD diagnostic systems and physical workspace tools carry official profiles tuned for India's major automakers.</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-center flex-1 w-full">
                {CAR_BRANDS.map((br) => (
                  <div key={br.id} className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 flex flex-col items-center justify-center gap-1.5 hover:border-orange-500/50 hover:bg-slate-950 transition-all group">
                    <div className="text-slate-400 group-hover:text-orange-500 transition-colors duration-200">
                      {br.logo("w-7 h-7")}
                    </div>
                    <span className="text-slate-300 text-[10px] font-bold tracking-wider uppercase group-hover:text-white transition-colors">{br.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Authorized Workshop Branches */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
              <div>
                <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-orange-600" />
                  Our Authorized Physical Workshop Branches
                </h3>
                <p className="text-slate-500 text-xs mt-1 font-medium">Drive in today or schedule an intake bay booking at either of our state-of-the-art multi-brand workshops.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Branch 1 */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 hover:border-orange-500/40 relative overflow-hidden group transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl group-hover:bg-orange-500/10 transition-all pointer-events-none" />
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-black tracking-wider text-orange-600 bg-orange-50 border border-orange-100 py-1 px-2.5 rounded-full inline-block">
                          Primary Head Office (Branch 1)
                        </span>
                        <span className="text-[10px] uppercase font-bold text-slate-500 bg-slate-200 py-1 px-2.5 rounded-full">
                          Purnea HQ
                        </span>
                      </div>
                      <h4 className="font-extrabold text-slate-850 text-base">Supreme Car Care — Purnea</h4>
                      <div className="space-y-1.5 text-xs text-slate-650">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-slate-800">Address:</span>
                            <p className="text-slate-700 font-bold mt-0.5">NH 31 UFRAIR CHOWK SHAKTI NAGAR PURNEA</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-1 bg-white border border-slate-200/60 rounded-lg p-2 text-[11px] font-semibold text-slate-600">
                          <span className="w-2 h-2 bg-green-500 rounded-full animate-ping shrink-0" />
                          <span>Landmark: Purnea NH 31 Highway Bypass Chowk</span>
                        </div>
                      </div>
                      <div className="pt-2">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Available Facilities:</span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="bg-white px-2 py-0.5 rounded border border-slate-200 text-[10px] font-bold text-slate-600">3D Wheel Alignment</span>
                          <span className="bg-white px-2 py-0.5 rounded border border-slate-200 text-[10px] font-bold text-slate-600">OBD Scanner Bay</span>
                          <span className="bg-white px-2 py-0.5 rounded border border-slate-200 text-[10px] font-bold text-slate-700">Multi-System Recalibration</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Branch 2 */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 hover:border-orange-500/40 relative overflow-hidden group transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl group-hover:bg-orange-500/10 transition-all pointer-events-none" />
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-black tracking-wider text-purple-700 bg-purple-50 border border-purple-100 py-1 px-2.5 rounded-full inline-block">
                          Second Branch (Branch 2)
                        </span>
                        <span className="text-[10px] uppercase font-bold text-slate-500 bg-slate-200 py-1 px-2.5 rounded-full">
                          Bhimnagar
                        </span>
                      </div>
                      <h4 className="font-extrabold text-slate-850 text-base">Supreme Car Care — Bhimnagar</h4>
                      <div className="space-y-1.5 text-xs text-slate-650">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-slate-800">Address:</span>
                            <p className="text-slate-700 font-bold mt-0.5">BHIMNAGAR KHONTHA LALPUR NEAR HP PETROL PUMP</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-1 bg-white border border-slate-200/60 rounded-lg p-2 text-[11px] font-semibold text-slate-600">
                          <span className="w-2 h-2 bg-orange-500 rounded-full animate-bounce shrink-0" />
                          <span>Landmark: Near HP Petrol Pump, Lalpur</span>
                        </div>
                      </div>
                      <div className="pt-2">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Available Facilities:</span>
                        <div className="flex flex-wrap gap-1.5">
                          <span className="bg-white px-2 py-0.5 rounded border border-slate-200 text-[10px] font-bold text-slate-600">Express General Service</span>
                          <span className="bg-white px-2 py-0.5 rounded border border-slate-200 text-[10px] font-bold text-slate-600">Automotive Engine Decarbon</span>
                          <span className="bg-white px-2 py-0.5 rounded border border-slate-200 text-[10px] font-bold text-slate-700">High-Pressure Brake Flush</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Support Directory */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-4 gap-2">
                <div>
                  <h3 className="text-lg font-black text-slate-800">Support & Workshop Contact Directory</h3>
                  <p className="text-slate-500 text-xs mt-1">Directly dial our desk line, email official proposals, or message key technical team managers.</p>
                </div>
                <div className="flex items-center gap-2 bg-orange-50 px-3.5 py-1.5 rounded-full border border-orange-100 text-orange-700 text-xs font-bold shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Landline Desk: 06454-242004</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {/* Landline */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between hover:border-orange-500/30 transition-all group">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-200 py-0.5 px-2.5 rounded-full">Primary Landline</span>
                    <Phone className="w-4 h-4 text-orange-650" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-slate-800 text-sm">Workshop Helpline</h4>
                    <p className="text-slate-500 text-[11px] leading-snug">Direct landline desk-support for general status checkups & feedback escalations.</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900 group-hover:text-orange-600 transition-colors">06454-242004</span>
                    <a href="tel:06454242004" className="text-[10px] font-bold text-orange-600 hover:underline">Dial Desk</a>
                  </div>
                </div>

                {/* Anayat Shaikh */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between hover:border-orange-500/30 transition-all group">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] uppercase font-bold text-orange-600 bg-orange-100 py-0.5 px-2.5 rounded-full">Proprietor & Owner</span>
                    <User className="w-4 h-4 text-orange-650" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-slate-800 text-sm">Anayat Shaikh</h4>
                    <p className="text-slate-500 text-[11px] leading-snug">Chief director & lead engineer steering custom restorations.</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900 group-hover:text-orange-600 transition-colors">+91 99058 43229</span>
                    <a href="https://wa.me/919905843229" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-orange-600 hover:underline">WhatsApp</a>
                  </div>
                </div>

                {/* Amod Kumar */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between hover:border-orange-500/30 transition-all group">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] uppercase font-bold text-blue-600 bg-blue-50 py-0.5 px-2.5 rounded-full">Service Manager</span>
                    <User className="w-4 h-4 text-slate-500" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-slate-800 text-sm">Amod Kumar</h4>
                    <p className="text-slate-500 text-[11px] leading-snug">Operations supervisor governing slots intake, bay tasks, & invoicing schedules.</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900 group-hover:text-orange-600 transition-colors">+91 80518 52075</span>
                    <a href="https://wa.me/918051852075" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-orange-600 hover:underline">WhatsApp</a>
                  </div>
                </div>

                {/* Md Hasim */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between hover:border-orange-500/30 transition-all group">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] uppercase font-bold text-green-600 bg-green-50 py-0.5 px-2.5 rounded-full">Diagnostic Expert</span>
                    <User className="w-4 h-4 text-slate-500" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-slate-800 text-sm">Md Hasim</h4>
                    <p className="text-slate-500 text-[11px] leading-snug">Principal electro-hydraulic engineer and OBD laptop calibration manager.</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900 group-hover:text-orange-600 transition-colors">+91 83404 41696</span>
                    <a href="https://wa.me/918340441696" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-orange-600 hover:underline">WhatsApp</a>
                  </div>
                </div>

                {/* Workshop Email */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between hover:border-orange-500/30 transition-all group">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] uppercase font-bold text-purple-600 bg-purple-50 py-0.5 px-2.5 rounded-full">Support Email</span>
                    <Mail className="w-4 h-4 text-slate-500" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-slate-800 text-sm">Official Email</h4>
                    <p className="text-slate-500 text-[11px] leading-snug">File-sharing for estimates, diagnostic PDFs, and custom queries.</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/60 flex flex-col xl:flex-row xl:items-center justify-between gap-1 overflow-hidden">
                    <span className="text-[10px] font-bold text-slate-800 group-hover:text-orange-600 transition-colors truncate block" title="supremecarcare786@gmail.com">supremecarcare786@gmail.com</span>
                    <a href="mailto:supremecarcare786@gmail.com" className="text-[10px] font-bold text-orange-600 hover:underline shrink-0">Mail us</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== SERVICE CATALOG EXPLORER ==================== */}
        {activeTab === 'catalog' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-slate-850">Service Catalog</h2>
                <p className="text-slate-500 text-xs">Explore and search our comprehensive physical and software diagnostic service tiers.</p>
              </div>

              {/* Dynamic Categorization Selector & Search */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="w-4 h-4 text-slate-400" />
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search services..."
                    className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm w-full sm:w-60 focus:outline-none focus:border-orange-500 active:border-orange-500"
                  />
                </div>
                <div className="relative">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="p-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold max-w-full focus:outline-none focus:border-orange-500 cursor-pointer"
                  >
                    <option value="All">All Categories</option>
                    {uniqueCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Category Quick Filter Pill Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`py-1.5 px-4 rounded-full text-xs font-bold transition-all shrink-0 ${selectedCategory === 'All' ? 'bg-orange-600 text-white shadow-md' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}
              >
                All Packages
              </button>
              {uniqueCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`py-1.5 px-4 rounded-full text-xs font-bold transition-all shrink-0 ${selectedCategory === cat ? 'bg-orange-600 text-white shadow-md' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* List Array Render */}
            {filteredServices.length === 0 ? (
              <div className="bg-slate-100 border border-dotted border-slate-350 p-12 text-center rounded-xl">
                <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <h3 className="font-extrabold text-slate-700">No Services Found</h3>
                <p className="text-slate-500 text-xs mt-1">Try resetting your search query string or filtering differently.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-4 text-orange-600 font-extrabold text-xs"
                >
                  Reset Active Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredServices.map((srv) => (
                  <div
                    key={srv.id}
                    className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-black uppercase text-orange-600 bg-orange-50 py-0.5 px-2.5 rounded-full border border-orange-100">
                          {srv.category}
                        </span>
                        {getIcon(srv.icon, 'w-6 h-6 text-slate-700')}
                      </div>
                      <h3 className="font-black text-slate-850 text-base mt-3 tracking-tight">{srv.name}</h3>
                      <p className="text-slate-500 text-xs leading-relaxed mt-2 line-clamp-3">{srv.description}</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <div className="flex gap-2 items-center text-[11px] text-slate-400">
                          <Clock className="w-3.5 h-3.5" strokeWidth={2.5} />
                          <span>Duration: <b>{srv.duration}</b></span>
                        </div>
                        <div className="mt-1">
                          <p className="text-[10px] text-slate-400 font-normal leading-none">Cost Window</p>
                          <span className="font-black text-orange-600 text-base">{srv.price}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => triggerPrefillBooking(srv.id)}
                        className="bg-slate-900 hover:bg-orange-600 text-white font-extrabold text-xs py-2 px-4 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer"
                      >
                        Schedule Bay
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== APPOINTMENT BOOKING CENTRE ==================== */}
        {activeTab === 'booking' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
            {/* Context/Help Column */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 space-y-4">
                <h3 className="text-xl font-black text-orange-500">Live Scheduling</h3>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Supreme Car Care uses a dynamic queue allocation program. Submitting this form secures your entry into 
                  the calendar file and triggers a direct notification link to the head supervisor.
                </p>
                <div className="pt-2 border-t border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="w-2.5 h-2.5 bg-green-500 rounded-full inline-block"></span>
                    <span>4 Workshop Bays Free Right Now</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="w-2.5 h-2.5 bg-orange-500 rounded-full inline-block"></span>
                    <span>Average Bay Diagnostic Turnaround: 2 Hrs</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <h4 className="font-extrabold text-slate-800 text-sm">Need AI Diagnostic Guidance first?</h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  If you aren't sure which service to select, paste your symptoms into our computerized AI advisor first 
                  to diagnose raw potential causes prior to book.
                </p>
                <button
                  onClick={() => setActiveTab('advisor')}
                  className="text-orange-600 font-extrabold text-xs flex items-center gap-1 hover:underline"
                >
                  Go to AI Diagnostics Board &rarr;
                </button>
              </div>
            </div>

            {/* Appointment Form Column */}
            <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-black text-slate-850">Schedule Automotive Workshop Bay</h2>
                <p className="text-slate-500 text-xs">Fill out accurate contact and scheduling dates for our service managers.</p>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-6">
                {/* Section: Your Details */}
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3 border-b pb-1.5">1. Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Customer Full Name *</label>
                      <input
                        type="text"
                        required
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                        placeholder="e.g. Anand Sharma"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp/Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                        placeholder="e.g. 9876543210 (No country code)"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address (Optional)</label>
                    <input
                      type="email"
                      value={bookingForm.email}
                      onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                      placeholder="e.g. anand@email.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                {/* Section: Vehicle Details */}
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3 border-b pb-1.5">2. Vehicle Specifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Car Brand *</label>
                      <BrandSelector
                        value={bookingForm.brand}
                        onChange={(val) => setBookingForm({ ...bookingForm, brand: val })}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Car Model *</label>
                      <input
                        type="text"
                        required
                        value={bookingForm.model}
                        onChange={(e) => setBookingForm({ ...bookingForm, model: e.target.value })}
                        placeholder="e.g. Fortuner GT / Civic VTEC 2021"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Section: Service Choice */}
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3 border-b pb-1.5">3. Select Workshop Service</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Catalogs Choice</label>
                      <select
                        value={bookingForm.serviceId}
                        onChange={(e) => setBookingForm({ ...bookingForm, serviceId: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm cursor-pointer focus:outline-none focus:border-orange-500 font-semibold text-slate-800"
                      >
                        <option value="">-- Choose from Dynamic Service Catalog --</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            [{s.category}] {s.name} ({s.price})
                          </option>
                        ))}
                        <option value="custom">Other / Custom Repair / Mixed Diagnostics</option>
                      </select>
                    </div>

                    {(bookingForm.serviceId === 'custom' || bookingForm.serviceId === '') && (
                      <div className="animate-fade-in">
                        <label className="block text-xs font-bold text-orange-600 mb-1">Specify Custom Consultation Service Name *</label>
                        <input
                          type="text"
                          required={bookingForm.serviceId === 'custom'}
                          value={bookingForm.customService}
                          onChange={(e) => setBookingForm({ ...bookingForm, customService: e.target.value })}
                          placeholder="e.g. Full mechanical engine mounting check up or customized dent work"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-orange-500"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Section: Branch Selection */}
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3 border-b pb-1.5">4. Select Workshop Branch</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Branch option 1 */}
                    <label className={`border rounded-xl p-4 flex items-start gap-3 cursor-pointer transition-all ${bookingForm.branch === 'Purnea Head Office' ? 'border-orange-500 bg-orange-50/40 shadow-sm' : 'border-slate-200 bg-slate-50/30 hover:border-slate-350'}`}>
                      <input
                        type="radio"
                        name="bookingBranch"
                        checked={bookingForm.branch === 'Purnea Head Office'}
                        onChange={() => setBookingForm({ ...bookingForm, branch: 'Purnea Head Office' })}
                        className="mt-1 text-orange-600 focus:ring-orange-500"
                      />
                      <div className="space-y-1">
                        <span className="font-extrabold text-xs text-slate-800 block">Purnea Head Office (Branch 1)</span>
                        <span className="text-slate-500 text-[10px] leading-snug block">NH 31, Ufrair Chowk, Shakti Nagar, Purnea</span>
                      </div>
                    </label>

                    {/* Branch option 2 */}
                    <label className={`border rounded-xl p-4 flex items-start gap-3 cursor-pointer transition-all ${bookingForm.branch === 'Bhimnagar Branch' ? 'border-orange-500 bg-orange-50/40 shadow-sm' : 'border-slate-200 bg-slate-50/30 hover:border-slate-350'}`}>
                      <input
                        type="radio"
                        name="bookingBranch"
                        checked={bookingForm.branch === 'Bhimnagar Branch'}
                        onChange={() => setBookingForm({ ...bookingForm, branch: 'Bhimnagar Branch' })}
                        className="mt-1 text-orange-600 focus:ring-orange-500"
                      />
                      <div className="space-y-1">
                        <span className="font-extrabold text-xs text-slate-800 block">Bhimnagar Branch (Branch 2)</span>
                        <span className="text-slate-500 text-[10px] leading-snug block">Bhimnagar Khontha, Lalpur (Near HP Petrol Pump)</span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Section: Preferred Date & Time */}
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3 border-b pb-1.5">5. Date & Slot Coordination</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Date *</label>
                      <input
                        type="date"
                        required
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Hourly Slot Allocation *</label>
                      <select
                        value={bookingForm.time}
                        onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm cursor-pointer focus:outline-none focus:border-orange-500 font-semibold"
                      >
                        <option value="09:00 AM">09:00 AM (Early Intake)</option>
                        <option value="10:30 AM">10:30 AM</option>
                        <option value="12:00 PM">12:00 PM (Noon Slot)</option>
                        <option value="01:30 PM">01:30 PM</option>
                        <option value="03:00 PM">03:00 PM (Afternoon Intake)</option>
                        <option value="04:30 PM">04:30 PM (Late Check-in)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Optional Symptoms Explanation notes */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Symptom notes or special equipment requests (Optional)</label>
                  <textarea
                    rows={3}
                    value={bookingForm.description}
                    onChange={(e) => setBookingForm({ ...bookingForm, description: e.target.value })}
                    placeholder="Describe squeaks, rattles, leaks, or panel numbers for precision scheduling advice."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-orange-500"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-extrabold py-3.5 px-6 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Request Booking & Compile WhatsApp Notification</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ==================== AI SYMPTOM DIAGNOSTICS BAY ==================== */}
        {activeTab === 'advisor' && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 border border-slate-800 space-y-4">
              <div className="flex items-center gap-3">
                <Laptop className="w-8 h-8 text-orange-500 animate-pulse" />
                <div>
                  <h2 className="text-xl md:text-2xl font-black">AI Workshop Diagnostics Supervisor</h2>
                  <p className="text-slate-400 text-xs">Run raw computerized analysis of vehicle symptoms, linked directly to active catalog prices.</p>
                </div>
              </div>
              <p className="text-slate-350 text-xs leading-relaxed max-w-2xl">
                Describe the clicking sounds, smoke traits, vibration RPM levels, or AC heat waves. Our generative diagnostics supervisor 
                interprets possible mechanical issues and maps them instantly to our Dynamic Service Catalog so you can book standard slots immediately.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Form Input Deck */}
              <div className="lg:col-span- così lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-800 text-base mb-4">Input Symptom Profile</h3>
                  <form onSubmit={handleAIAssessor} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Vehicle Brand Context</label>
                      <BrandSelector
                        value={diagnoseBrand}
                        onChange={setDiagnoseBrand}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Vehicle Model Details</label>
                      <input
                        type="text"
                        value={diagnoseModel}
                        onChange={(e) => setDiagnoseModel(e.target.value)}
                        placeholder="e.g. Fortuner Sigma4 2022"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">State Symptoms or Abnormal Behavior *</label>
                      <textarea
                        required
                        rows={4}
                        value={diagnoseInput}
                        onChange={(e) => setDiagnoseInput(e.target.value)}
                        placeholder="Describe what is happening... e.g. Stepping on brakes produces high pitched metal grinding sounds; AC system blowing moist warm hair after driving 10 minutes on highway."
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:border-orange-500"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={diagnoseLoading || !diagnoseInput.trim()}
                      className={`w-full font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
                        diagnoseLoading 
                          ? 'bg-slate-350 text-slate-600 cursor-not-allowed' 
                          : 'bg-orange-600 hover:bg-orange-700 text-white shadow-md'
                      }`}
                    >
                      {diagnoseLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-slate-400 border-t-slate-800 rounded-full animate-spin"></div>
                          <span>Analyzing...</span>
                        </>
                      ) : (
                        <>
                          <Activity className="w-5 h-5" />
                          <span>Trigger Diagnostics Simulation</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 text-[10px] text-slate-400 flex items-start gap-1.5 leading-relaxed">
                  <Info className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
                  <span>The diagnostics supervisor maps natural text against actual services present in Supreme databases via advanced semantic patterns.</span>
                </div>
              </div>

              {/* Diagnosis Output Screen */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                {/* Loader state */}
                {diagnoseLoading && (
                  <div className="bg-white border border-slate-200 rounded-xl p-8 text-center flex-1 flex flex-col items-center justify-center min-h-[350px] space-y-4 shadow-sm animate-pulse">
                    <Laptop className="w-12 h-12 text-orange-500 animate-bounce" />
                    <h3 className="font-extrabold text-slate-800 text-base">Running OBD-II Simulator AI Kernel</h3>
                    <p className="text-slate-500 text-xs max-w-sm">{diagnoseLoadingMsg}</p>
                  </div>
                )}

                {/* Normal Blank state */}
                {!diagnoseLoading && !diagnosisResult && !errorMessage && (
                  <div className="bg-white border border-slate-200 rounded-xl p-8 text-center flex-1 flex flex-col items-center justify-center min-h-[350px] space-y-3 shadow-sm">
                    <div className="bg-slate-100 p-4 rounded-full text-slate-400">
                      <Laptop className="w-10 h-10" />
                    </div>
                    <h3 className="font-extrabold text-slate-700">Awaiting Profile Input</h3>
                    <p className="text-slate-500 text-xs max-w-xs leading-relaxed">
                      Complete the vehicle brand and diagnostic message fields on the left, then click simulated trigger button to obtain output.
                    </p>
                  </div>
                )}

                {/* Error State */}
                {errorMessage && (
                  <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-6 min-h-[350px] flex flex-col items-center justify-center text-center space-y-3">
                    <AlertTriangle className="w-10 h-10 text-red-600 animate-bounce" />
                    <h3 className="font-black text-slate-850">AI Engine Temporarily Occupied</h3>
                    <p className="text-xs max-w-md leading-relaxed">{errorMessage}</p>
                    <p className="text-[11px] text-slate-500 mt-2">
                      Don't worry, you can easily schedule a physical bypass checkup from our normal booking screen immediately!
                    </p>
                    <button
                      onClick={() => setActiveTab('booking')}
                      className="bg-slate-900 text-white font-bold text-xs py-2 px-4 rounded-lg hover:bg-slate-800 transition-all"
                    >
                      Go to Normal Booking Block
                    </button>
                  </div>
                )}

                {/* Active Result Screen */}
                {!diagnoseLoading && diagnosisResult && (
                  <div className="bg-white border-2 border-slate-350 rounded-xl p-6 shadow-md flex-1 flex flex-col justify-between space-y-6 animate-fade-in">
                    
                    {/* Header: Severity Badge */}
                    <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 leading-none block">Diagnosis For</span>
                        <span className="font-black text-slate-850 text-sm leading-none">{diagnoseBrand} {diagnoseModel || 'Vehicle'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-700">Estimated Severity:</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-black uppercase text-white shadow-sm ${
                          diagnosisResult.severity === 'High' 
                            ? 'bg-red-600 border border-red-700' 
                            : diagnosisResult.severity === 'Medium' 
                              ? 'bg-orange-500 border border-orange-650' 
                              : 'bg-green-600 border border-green-700'
                        }`}>
                          {diagnosisResult.severity}
                        </span>
                      </div>
                    </div>

                    {/* Explanation */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">Mechanical Analysis</h4>
                      <p className="text-slate-700 text-xs md:text-sm leading-relaxed font-medium">
                        {diagnosisResult.explanation}
                      </p>
                    </div>

                    {/* Possible Causes List */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">Potential Root Causes</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {diagnosisResult.possibleCauses.map((cause, i) => (
                          <li key={i} className="flex items-center gap-1.5 p-2 bg-slate-50 border border-slate-100 rounded-lg text-xs font-semibold text-slate-700">
                            <span className="w-1.5 h-1.5 bg-orange-600 rounded-full shrink-0"></span>
                            <span>{cause}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Safety Alert (If high or medium) */}
                    <div className="bg-orange-50 border border-orange-250 rounded-lg p-3 text-orange-950 flex gap-2.5 items-start">
                      <AlertTriangle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-[11px] font-black uppercase tracking-tight text-orange-850">Critical Safety Precaution</h5>
                        <p className="text-[11px] leading-normal font-medium mt-0.5">{diagnosisResult.safetyWarning}</p>
                      </div>
                    </div>

                    {/* Mapped Service Link Recommendation */}
                    <div className="border-t pt-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">Dynamic Suggested Actions</span>
                        <span className="font-extrabold text-slate-800 text-xs md:text-sm">
                          {diagnosisResult.recommendedCustomAction || "We recommend Booking inspection."}
                        </span>
                      </div>

                      {/* Recommend direct selection pre-fill link */}
                      <div className="flex gap-2 w-full md:w-auto">
                        {diagnosisResult.recommendedServiceIds && diagnosisResult.recommendedServiceIds.length > 0 ? (
                          <button
                            onClick={() => {
                              const bestId = diagnosisResult.recommendedServiceIds[0];
                              const actualSrv = services.find(s => s.id === bestId);
                              triggerPrefillBooking(bestId, actualSrv ? '' : 'AI Suggested custom calibration setup');
                            }}
                            className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold py-2 px-5 text-xs rounded-xl shadow-md transition-all flex items-center gap-1 w-full justify-center"
                          >
                            <span>Pre-fill & Book This Advice</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => triggerPrefillBooking('custom', 'Custom AI diagnostic session requested')}
                            className="bg-slate-900 hover:bg-orange-600 text-white font-extrabold py-2 px-5 text-xs rounded-xl shadow-md transition-all flex items-center gap-1 w-full justify-center"
                          >
                            <span>Book Consultation General Service</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Disclaimers */}
                    <div className="text-[9px] text-slate-400 leading-snug text-center border-t border-slate-100 pt-2 font-medium">
                      ⚠️ <b>Disclaimer:</b> {diagnosisResult.diagnosticDisclaimer}
                    </div>

                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== INQUIRY GENERAL DESK ==================== */}
        {activeTab === 'inquiries' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
            {/* Left Box FAQ */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 space-y-4">
                <h3 className="text-xl font-black">Workshop Inquiry Desk</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Have unique custom projects? Need rare vintage parts? Or perhaps you want an in-depth estimation of restoration panel works? 
                  File a general workshop inquiry. Submissions save to our host file and dispatch a direct messenger window targeting Supreme's admin hotline immediately.
                </p>
                <div className="border-t border-slate-800 pt-4 space-y-3.5">
                  <div className="flex items-start gap-2.5 text-xs text-slate-300">
                    <User className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">Owner & Lead Assessor:</span>
                      <span className="text-slate-400">Anayat Shaikh (WhatsApp: +91 99058 43229)</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-slate-300">
                    <Phone className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">Primary Landline Helpline:</span>
                      <span className="text-slate-400">06454-242004</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-slate-300">
                    <Mail className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">Official Email Address:</span>
                      <span className="text-slate-400">supremecarcare786@gmail.com</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-slate-300">
                    <User className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block">Active Workshops Dispatch Team:</span>
                      <span className="text-slate-400 block">• Amod Kumar: +91 80518 52075</span>
                      <span className="text-slate-400 block">• Md Hasim: +91 83404 41696</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
                <h4 className="font-bold text-slate-800 text-xs md:text-sm">Multi-Brand Inquiry Policy</h4>
                <p className="text-slate-500 text-[11px] leading-relaxed">
                  We reply to WhatsApp inquires within 1 hour during active duty hours (09:00 AM - 07:00 PM). Ensure you include valid phone details.
                </p>
              </div>
            </div>

            {/* Form Box */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
              <div className="mb-6">
                <h2 className="text-2xl font-black text-slate-850">Submit Custom Mechanical / Restoration Inquiry</h2>
                <p className="text-slate-500 text-xs">Outline specific repair details below.</p>
              </div>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-650 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-650 mb-1">Mobile WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={inquiryForm.phone}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                      placeholder="e.g. 9905843229"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-650 mb-1">Car Brand Context</label>
                    <input
                      type="text"
                      value={inquiryForm.brand}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, brand: e.target.value })}
                      placeholder="e.g. Mercedes-Benz"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-650 mb-1">Car Model</label>
                    <input
                      type="text"
                      value={inquiryForm.model}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, model: e.target.value })}
                      placeholder="e.g. C-Class C200"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-650 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={inquiryForm.email}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                    placeholder="e.g. ramesh@email.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-650 mb-1">Write your question or request *</label>
                  <textarea
                    required
                    rows={4}
                    value={inquiryForm.message}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                    placeholder="Describe specific modifications, customized paint panels, budget parameters, or timing expectations."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-orange-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-orange-600 text-white font-extrabold py-3 rounded-xl transition-all shadow-md active:scale-95 text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-5 h-5 text-orange-500" />
                  <span>Submit Inquiry & Open WhatsApp Direct Messaging</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ==================== ADMINISTRATORS WORKSPACE PANEL ==================== */}
        {activeTab === 'admin' && (
          <div className="space-y-8 animate-fade-in">
            {/* Auth check panel if locked */}
            {!isAdminUnlocked ? (
              <div className="max-w-md mx-auto bg-white rounded-2xl border-2 border-slate-350 p-6 shadow-xl space-y-6 text-center">
                <div className="bg-slate-100 p-4 rounded-full w-14 h-14 mx-auto text-slate-550 flex items-center justify-center">
                  <Lock className="w-8 h-8 text-slate-700" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-800">Administrative Workspace Verification</h2>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                    Verify owner identities to edit service catalogs, manage customer slot inquiries, and inspect appointment files.
                  </p>
                </div>

                <form onSubmit={checkAdminUnlock} className="space-y-4">
                  <div>
                    <label className="block text-left text-xs font-bold text-slate-600 mb-1">Owner Password Key</label>
                    <input
                      type="password"
                      required
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="Type 'owner' or 'supreme990' for access"
                      className="w-full bg-slate-50 border border-slate-250 rounded-xl p-3 text-center text-sm focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white font-extrabold py-3 rounded-xl transition-all shadow-md text-sm cursor-pointer"
                  >
                    Unlock Workshop Board
                  </button>
                </form>

                <div className="text-[10px] text-slate-400 bg-slate-50 p-3 rounded-lg leading-normal">
                  💡 <b>Integration Note:</b> Use general access credentials <code>owner</code> or <code>supreme990</code> to access live database lists.
                </div>
              </div>
            ) : (
              // Unlocked Board views
              <div className="space-y-8">
                
                {/* Header Block */}
                <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 bg-green-500 rounded-full inline-block animate-ping"></span>
                      <span className="text-[10px] text-orange-400 uppercase font-black tracking-widest leading-none">Database Controller Active</span>
                    </div>
                    <h2 className="text-2xl font-black text-white mt-1">Supreme Owner Workspace</h2>
                    <p className="text-slate-400 text-xs">Directly edit services of the live catalog, and check physical slot directories.</p>
                  </div>
                  <button
                    onClick={() => {
                      setIsAdminUnlocked(false);
                      setAdminPassword('');
                    }}
                    className="bg-slate-800 text-xs font-bold py-2 px-4 rounded-xl border border-slate-700 hover:bg-slate-700 text-white"
                  >
                    Lock Board
                  </button>
                </div>

                {/* Grid Split: Left CRUD catalog - Right Live client lists */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Left Column CRUD Catalogs */}
                  <div className="lg:col-span- così lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
                    <div>
                      <span className="text-[9px] uppercase font-black tracking-wide text-orange-600 bg-orange-50 border border-orange-100 py-0.5 px-2 rounded-full inline-block mb-1">
                        Catalog Node
                      </span>
                      <h3 className="font-extrabold text-slate-850 text-base">
                        {serviceCrudMode === 'create' ? 'Create New Workshop Service' : 'Edit Selected Mechanical Service'}
                      </h3>
                      <p className="text-slate-500 text-xs">Changes immediately save to persistent storage.</p>
                    </div>

                    <form onSubmit={triggerAddOrEditService} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">Service Package Name *</label>
                        <input
                          type="text"
                          required
                          value={serviceForm.name}
                          onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                          placeholder="e.g. Computerized Wheel Alignment"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-orange-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1">Category Group *</label>
                          <select
                            value={serviceForm.category}
                            onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-bold cursor-pointer focus:outline-none focus:border-orange-500"
                          >
                            <option value="Periodic Maintenance">Periodic Maintenance</option>
                            <option value="AC & Climate">AC & Climate</option>
                            <option value="Brakes & Suspension">Brakes & Suspension</option>
                            <option value="Detailing & Aesthetics">Detailing & Aesthetics</option>
                            <option value="Denting & Painting">Denting & Painting</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1">Graphic Logo Icon</label>
                          <select
                            value={serviceForm.icon}
                            onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value })}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-bold cursor-pointer focus:outline-none focus:border-orange-500"
                          >
                            <option value="Wrench">Wrench (Maintenance)</option>
                            <option value="Gauge">Gauge (Tuning)</option>
                            <option value="ShieldCheck">Shield (Safety Check)</option>
                            <option value="Wind">Wind (AC system)</option>
                            <option value="Thermometer">Thermometer (Climate/Evaporator)</option>
                            <option value="Disc">Disc (Brakes)</option>
                            <option value="Activity">Activity (Diagnostics/Suspension)</option>
                            <option value="Sparkles">Sparkles (Polishing/Waxing)</option>
                            <option value="Sun">Sun (Headlamps/Glass)</option>
                            <option value="Paintbrush">Paintbrush (Paint panel)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1">Price / Range tag *</label>
                          <input
                            type="text"
                            required
                            value={serviceForm.price}
                            onChange={(e) => setServiceForm({ ...serviceForm, price: e.target.value })}
                            placeholder="e.g. ₹600 or ₹600 - ₹1,200"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-orange-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-600 mb-1">Required Duration *</label>
                          <input
                            type="text"
                            required
                            value={serviceForm.duration}
                            onChange={(e) => setServiceForm({ ...serviceForm, duration: e.target.value })}
                            placeholder="e.g. 1.5 Hours or 2 Days"
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-orange-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-600 mb-1">Service Description *</label>
                        <textarea
                          required
                          rows={4}
                          value={serviceForm.description}
                          onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                          placeholder="Provide detailed breakdown of what is included (e.g. spark plugs, coolant wash etc)."
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-orange-500"
                        ></textarea>
                      </div>

                      <div className="flex gap-2">
                        {serviceCrudMode === 'edit' && (
                          <button
                            type="button"
                            onClick={() => {
                              setServiceCrudMode('create');
                              setSelectedCrudId(null);
                              setServiceForm({
                                name: '',
                                category: 'Periodic Maintenance',
                                description: '',
                                price: '',
                                duration: '',
                                icon: 'Wrench',
                              });
                            }}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-extrabold py-2.5 px-4 rounded-lg flex-1 transition-all"
                          >
                            Cancel Edit
                          </button>
                        )}
                        <button
                          type="submit"
                          className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-extrabold py-2.5 px-5 rounded-lg flex-1 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          <span>{serviceCrudMode === 'create' ? 'Insert Service In Catalog' : 'Save Changes'}</span>
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Right Column lists directories */}
                  <div className="lg:col-span-7 space-y-6">
                    {/* Active dynamic catalogue list summary (Allowing swift edit / delete) */}
                    <div className="bg-white border border-slate-200 rounded-xl p-6">
                      <h3 className="font-extrabold text-slate-850 text-base mb-4 flex items-center justify-between">
                        <span>Dynamic Service Catalog ({services.length})</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase">Actions</span>
                      </h3>

                      <div className="max-h-60 overflow-y-auto pr-1 space-y-2 border rounded-lg p-2 bg-slate-50">
                        {services.map((s) => (
                          <div key={s.id} className="bg-white p-3 rounded-lg border border-slate-250 flex items-center justify-between gap-3 text-xs shadow-sm hover:border-orange-200/60">
                            <div>
                              <div className="flex gap-2 items-center">
                                <span className="text-[9px] font-black uppercase text-slate-400">ID: {s.id}</span>
                                <span className="font-extrabold text-slate-850">{s.name}</span>
                              </div>
                              <p className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">{s.description}</p>
                              <p className="text-[10px] font-bold text-orange-600 mt-0.5">{s.price} • {s.duration}</p>
                            </div>

                            <div className="flex gap-1">
                              <button
                                onClick={() => loadServiceForEdit(s)}
                                className="bg-slate-100 hover:bg-orange-100 hover:text-orange-700 p-1.5 rounded text-slate-600 transition-all cursor-pointer"
                                title="Edit this service"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => deleteServiceInCatalog(s.id)}
                                className="bg-slate-100 hover:bg-red-100 hover:text-red-700 p-1.5 rounded text-slate-650 transition-all cursor-pointer"
                                title="Delete this service"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pending Appointments Database */}
                    <div className="bg-white border border-slate-200 rounded-xl p-6">
                      <h3 className="font-extrabold text-slate-850 text-base mb-3 flex justify-between items-center">
                        <span>Submitted Online Appointments ({appointmentsList.length})</span>
                        <span className="text-[9px] bg-slate-100 border py-0.5 px-2 rounded-full font-bold text-slate-500">Live Queue</span>
                      </h3>

                      {appointmentsList.length === 0 ? (
                        <p className="text-slate-400 text-xs italic py-4 text-center">No appointments submitted online yet.</p>
                      ) : (
                        <div className="max-h-60 overflow-y-auto pr-1 space-y-2.5">
                          {appointmentsList.map((apt) => (
                            <div key={apt.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 text-xs space-y-2 hover:border-slate-350">
                              <div className="flex justify-between items-start">
                                <div>
                                  <span className="font-extrabold text-slate-850 text-sm">{apt.name}</span>
                                  <span className="text-slate-500 text-[10px] block font-medium">Phone: <b>{apt.phone}</b> {apt.email && `• Email: ${apt.email}`}</span>
                                </div>
                                <span className="bg-orange-50 border border-orange-200 text-orange-700 py-0.5 px-2 rounded font-black text-[9px] uppercase">
                                  {apt.status}
                                </span>
                              </div>

                              <div className="grid grid-cols-2 gap-2 text-[11px] bg-white p-2 rounded border border-slate-150 font-semibold text-slate-700">
                                <div>🚘 Car: <b className="text-slate-850">{apt.brand} {apt.model}</b></div>
                                <div>🛠️ Job: <b className="text-slate-850">{apt.serviceName}</b></div>
                                <div>📅 Date: <b className="text-slate-850">{apt.date}</b></div>
                                <div>🕒 Slot: <b className="text-slate-850">{apt.time}</b></div>
                                <div className="col-span-2 border-t pt-1 mt-0.5 text-[10px] text-slate-500">🏢 Workshop Branch: <b className="text-orange-700">{apt.branch || 'Purnea Head Office'}</b></div>
                              </div>

                              {apt.description && (
                                <p className="text-[10px] text-slate-500 leading-normal bg-white p-1.5 rounded border italic">
                                  Notes: "{apt.description}"
                                </p>
                              )}

                              <div className="flex justify-between items-center pt-1.5 text-[10px] text-slate-400 border-t border-dotted">
                                <span>Date Created: {new Date(apt.createdAt).toLocaleString()}</span>
                                <a
                                  href={`https://wa.me/91${apt.phone}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-orange-600 font-extrabold hover:underline"
                                >
                                  Contact via WhatsApp &rarr;
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Pending General Inquiries Database */}
                    <div className="bg-white border border-slate-200 rounded-xl p-6">
                      <h3 className="font-extrabold text-slate-850 text-base mb-3">
                        Submitted Custom Workshop Inquiries ({inquiriesList.length})
                      </h3>

                      {inquiriesList.length === 0 ? (
                        <p className="text-slate-400 text-xs italic py-4 text-center">No custom inquiries logged yet.</p>
                      ) : (
                        <div className="max-h-60 overflow-y-auto pr-1 space-y-2">
                          {inquiriesList.map((inq) => (
                            <div key={inq.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 text-xs space-y-1.5">
                              <div className="flex justify-between items-start">
                                <div>
                                  <span className="font-black text-slate-800">{inq.name}</span>
                                  <span className="text-slate-500 block text-[10px]">Contact: <b>{inq.phone}</b> {inq.email && `• ${inq.email}`}</span>
                                </div>
                                <span className="text-[10px] text-slate-400">{new Date(inq.submittedAt).toLocaleDateString()}</span>
                              </div>

                              <p className="text-slate-700 bg-white p-2 rounded border border-slate-150 leading-relaxed text-[11px] font-medium">
                                💬 "{inq.message}"
                              </p>

                              {inq.brand && (
                                <div className="text-[10px] text-slate-500">
                                  Context Vehicle: <b>{inq.brand} {inq.model}</b>
                                </div>
                              )}

                              <div className="text-right pt-1.5 border-t border-dotted">
                                <a
                                  href={`https://wa.me/91${inq.phone}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[11px] text-orange-600 font-extrabold hover:underline"
                                >
                                  Reply via WhatsApp Direct Chat &rarr;
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>
                </div>

              </div>
            )}
          </div>
        )}

      </main>

      {/* CORE FOOTER */}
      <footer className="mt-auto bg-slate-950 border-t border-slate-900 text-slate-400 py-6 px-4 md:px-8 text-xs shrink-0 select-none">
        <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-bold text-slate-200">★ Supreme Car Care Services - Multi-Brand Authorized Intake Terminal</span>
            <span className="text-[10px] text-slate-500">&copy; 2026 Supreme Car Care Workshop Panel. Engineered with active local JSON Persistence.</span>
          </div>
          <div className="flex gap-4 md:gap-6 flex-wrap justify-center font-bold text-slate-350">
            <span className="hover:text-orange-500 cursor-pointer">Service Guidelines</span>
            <span>•</span>
            <span className="hover:text-orange-500 cursor-pointer">Brake & AC Calibration SOP</span>
            <span>•</span>
            <span className="hover:text-orange-500 cursor-pointer">OBD-II Direct Feed</span>
          </div>
        </div>
      </footer>

      {/* SUCCESS MODAL: APPOINTMENT CONFIRMATION BLOCK */}
      {bookingSuccessData && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white border-2 border-slate-350 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-6">
            
            {/* Header Success symbol */}
            <div className="text-center space-y-2">
              <div className="bg-green-150 inline-flex items-center justify-center w-14 h-14 rounded-full text-green-700 mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-slate-850">Online Booking Successful!</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Your workshop booking reference has been securely registered in scheduling databases.
              </p>
            </div>

            {/* Dynamic summary block */}
            <div className="border rounded-xl p-4 bg-slate-50 gap-4 text-xs space-y-2 font-semibold">
              <div className="flex justify-between border-b pb-1.5 text-slate-500 text-[10px] uppercase">
                <span>Ref Number: #{bookingSuccessData.appointment.id}</span>
                <span>Intake Pending</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-slate-700">
                <div>👤 Customer Name: <span className="text-slate-900 font-bold">{bookingSuccessData.appointment.name}</span></div>
                <div>📞 Mobile Phone: <span className="text-slate-900 font-bold">{bookingSuccessData.appointment.phone}</span></div>
                <div>🚘 Car Model: <span className="text-slate-900 font-bold">{bookingSuccessData.appointment.brand} - {bookingSuccessData.appointment.model}</span></div>
                <div>🛠️ Selected Job: <span className="text-slate-900 font-bold">{bookingSuccessData.appointment.serviceName}</span></div>
                <div>📅 Intake Date: <span className="text-slate-900 font-bold">{bookingSuccessData.appointment.date}</span></div>
                <div>🕒 Hourly Slot: <span className="text-slate-900 font-bold">{bookingSuccessData.appointment.time}</span></div>
                <div className="col-span-2 border-t pt-1.5 mt-0.5">🏢 Selected Branch: <span className="text-orange-750 font-extrabold">{bookingSuccessData.appointment.branch || 'Purnea Head Office'}</span></div>
              </div>
            </div>

            {/* Crucial Instruction dispatching notification to owner */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3.5 text-orange-950 text-xs">
              <p className="font-bold flex items-center gap-1.5 mb-1 text-orange-850">
                <AlertTriangle className="w-4 h-4 text-orange-600 shrink-0" />
                Dispatch Workshop Notification via WhatsApp
              </p>
              <p className="leading-snug text-slate-700">
                To guarantee your scheduled diagnostics bay and receive an immediate physical callback from Owner 
                <b> Anayat Shaikh</b>, please click the button below to transmit details directly to owner WhatsApp at <b>9905843229</b>.
              </p>
            </div>

            {/* CTA Option button */}
            <div className="flex gap-3">
              <button
                onClick={() => setBookingSuccessData(null)}
                className="bg-slate-200 hover:bg-slate-350 text-slate-800 font-bold py-2.5 px-4 rounded-xl text-xs transition-all flex-1"
              >
                Close Window
              </button>
              <a
                href={bookingSuccessData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setBookingSuccessData(null)}
                className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold py-2.5 px-4 rounded-xl text-xs transition-all flex-1 text-center flex items-center justify-center gap-1 shadow-md shadow-orange-600/10 cursor-pointer"
              >
                <span>Notify Owner via WhatsApp</span>
                <ChevronRight className="w-4.5 h-4.5" />
              </a>
            </div>

          </div>
        </div>
      )}

      {/* SUCCESS MODAL: GENERAL INQUIRY CONFIRMATION BLOCK */}
      {inquirySuccessData && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white border-2 border-slate-350 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-6">
            
            <div className="text-center space-y-2">
              <div className="bg-green-150 inline-flex items-center justify-center w-12 h-12 rounded-full text-green-700 mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-black text-slate-850">Inquiry Logged Successfully</h3>
              <p className="text-slate-500 text-[11px] leading-relaxed">
                Your request has been successfully committed to our persistent database!
              </p>
            </div>

            <div className="bg-slate-50 border rounded-xl p-4 text-xs font-semibold space-y-1.5 text-slate-700">
              <div>👤 Client Name: <span className="text-slate-950 font-bold">{inquirySuccessData.inquiry.name}</span></div>
              <div>📞 Client Phone: <span className="text-slate-950 font-bold">{inquirySuccessData.inquiry.phone}</span></div>
              <div>🚘 Specified Car: <span className="text-slate-950 font-bold">{inquirySuccessData.inquiry.brand} {inquirySuccessData.inquiry.model || ''}</span></div>
              <div>📝 Requested Message: <p className="mt-1 p-2 bg-white rounded border italic font-normal text-slate-600">"{inquirySuccessData.inquiry.message}"</p></div>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 text-orange-950 text-xs leading-relaxed">
              Click the button below to initiate a live WhatsApp conversational chat with owner <b>Anayat Shaikh</b> at <b>9905843229</b>.
            </div>

            <div className="flex gap-3 text-xs">
              <button
                onClick={() => setInquirySuccessData(null)}
                className="bg-slate-200 hover:bg-slate-350 text-slate-800 font-bold py-2.5 px-4 rounded-xl flex-1 transition-all"
              >
                Close Window
              </button>
              <a
                href={inquirySuccessData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setInquirySuccessData(null)}
                className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold py-2.5 px-4 rounded-xl flex-1 text-center flex items-center justify-center gap-1 shadow-md cursor-pointer"
              >
                <span>Direct WhatsApp Chat</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
