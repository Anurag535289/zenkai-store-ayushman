import React, { useState, useEffect, useMemo, Component } from 'react';
import { createClient } from '@supabase/supabase-js';

// ==========================================
// ERROR BOUNDARY (Crash Prevention)
// ==========================================
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0D0D0D] flex flex-col items-center justify-center p-6 text-center text-white">
          <div className="w-16 h-16 bg-red-600/20 text-red-500 rounded-full flex items-center justify-center text-3xl mb-6">⚠️</div>
          <h1 className="text-2xl font-black uppercase tracking-widest mb-2">System Reset Needed</h1>
          <p className="text-zinc-400 text-sm mb-6 max-w-md">An old memory fragment caused a glitch. Please clear it by clicking the button below.</p>
          <button onClick={() => { localStorage.clear(); window.location.reload(); }} className="bg-[#E53935] hover:bg-red-600 text-white font-bold text-xs uppercase px-8 py-4 rounded-xl transition-all shadow-lg">Clear Glitch & Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ==========================================
// SUPABASE SECURE AUTH INITIALIZATION
// ==========================================
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ==========================================
// 🔴 WEBSITE 3 SPECIFIC IDENTITY 🔴
// ==========================================
const BUSINESS_ID = 'ZENKAI-AYUSHMAN';
const AGENT_ID = 'AGT-AYUSHMAN'; 
const AGENT_LOCATION = "St. Joseph's Convent School"; 
const AGENT_NAME = 'Ayushman Rawat';

// ==========================================
// ICONS & LOGOS
// ==========================================
const ZenkaiLogo = ({ className = "h-12" }) => (
  <svg className={className} viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 70 Q 140 25, 260 10" stroke="#E53935" strokeWidth="5" strokeLinecap="round" />
    <g fill="#E53935">
      <path d="M30 55 H55 L30 90 H55" stroke="#E53935" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M70 72.5 H92 C92 57.5, 70 57.5, 70 72.5 C70 87.5, 92 87.5, 92 83.5" stroke="#E53935" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M107 90 V57.5 C107 57.5, 130 54, 130 72.5 V90" stroke="#E53935" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M145 50 V90 M145 72.5 L165 57.5 M145 72.5 L165 90" stroke="#E53935" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M197 90 V72.5 C197 57.5, 178 57.5, 178 72.5 C178 87.5, 197 87.5, 197 90" stroke="#E53935" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M212 57.5 V83.5 C212 90, 224 90, 224 83.5" stroke="#E53935" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <path d="M50 110 H105" stroke="#E53935" strokeWidth="2.5" strokeLinecap="round" />
    <text x="145" y="115" fill="#E53935" fontFamily="sans-serif" fontSize="15" fontWeight="900" letterSpacing="4" textAnchor="middle">STORE</text>
    <path d="M185 110 H240" stroke="#E53935" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const SvgIcon = ({ name, className = "w-5 h-5" }) => {
  switch (name) {
    case 'dashboard': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" /></svg>;
    case 'products': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>;
    case 'orders': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>;
    case 'settings': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /></svg>;
    case 'drops': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
    case 'tickets': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" /></svg>;
    case 'coupons': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M6 20a1 1 0 001-1v-1a2 2 0 012-2h2a2 2 0 012 2v1a1 1 0 001 1h6a1 1 0 001-1V7a2 2 0 00-2-2h-1a2 2 0 01-2 2h-2a2 2 0 01-2-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v12a1 1 0 001 1z" /></svg>;
    case 'export': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>;
    case 'billing': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" /></svg>;
    case 'home_icon': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
    case 'shop_icon': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>;
    case 'track_icon': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>;
    case 'help_icon': return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
    default: return null;
  }
};

const safeParse = (key, defaultVal) => {
  try { return JSON.parse(localStorage.getItem(key)) || defaultVal; }
  catch(e) { return defaultVal; }
};

const resizeImageToBase64 = (file, maxWidth = 800) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scaleSize = maxWidth / img.width;
        canvas.width = maxWidth;
        canvas.height = img.height * scaleSize;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.6));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
};

function MainApp() {
  const [portal, setPortal] = useState('customer');
  const [customerTab, setCustomerTab] = useState('home');
  const [adminTab, setAdminTab] = useState('dashboard');
  
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminEmailInput, setAdminEmailInput] = useState('');
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // DEEP DATA STATES (Persistent in Browser for Website 3 - Ayushman)
  const [products, setProducts] = useState(() => safeParse('zk3_products', [
    { id: 'P-001', agentId: AGENT_ID, name: 'Roronoa Zoro Three-Sword Style Poster', anime: 'One Piece', price: 299, remainingStock: 5, dropStock: 20, description: 'High-definition minimalist art poster.', badge: 'Limited Stock', images: ['https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=500&q=80'], isPublished: true, gradient: 'from-emerald-500 to-green-700' },
    { id: 'P-002', agentId: AGENT_ID, name: 'Gojo Satoru Infinite Void Acrylic Keychain', anime: 'Jujutsu Kaisen', price: 149, remainingStock: 12, dropStock: 15, description: 'Premium double-sided acrylic keychain.', badge: 'Trending', images: ['https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&q=80'], isPublished: true, gradient: 'from-blue-600 to-indigo-700' }
  ]));
  const [orders, setOrders] = useState(() => safeParse('zk3_orders', []));
  const [drops, setDrops] = useState(() => safeParse('zk3_drops', [{ id: 'drop-001', number: 'Drop #001', name: 'Curse Collection', deliveryWeek: 'Pending', status: 'Live' }]));
  const [coupons, setCoupons] = useState(() => safeParse('zk3_coupons', [{ id: 'c-1', code: 'ZENKAI10', type: 'Percentage', value: 10, isSecret: false, isActive: true }, { id: 'c-2', code: 'FLAT50', type: 'Fixed', value: 50, isSecret: false, isActive: true }]));
  const [tickets, setTickets] = useState(() => safeParse('zk3_tickets', []));
  const [faqs, setFaqs] = useState(() => safeParse('zk3_faqs', [{ id: '1', question: 'How do Weekly Drops work?', answer: 'We manufacture only what is pre-ordered. No overstock.' }, { id: '2', question: 'Is Cash on Delivery available?', answer: 'Yes! 100% COD at your local school hub.' }]));
  const [bills, setBills] = useState(() => safeParse('zk3_bills', []));
  const [logs, setLogs] = useState(() => safeParse('zk3_logs', []));
  const [toasts, setToasts] = useState([]);
  
  const [settings, setSettings] = useState(() => safeParse('zk3_settings', {
    announcement: '🔥 WEEKLY DROP #001 "CURSE COLLECTION" LIVE NOW • CASH ON DELIVERY ONLY • NO ACCOUNT REQUIRED!',
    googleFormLink: 'https://forms.google.com',
    isGoogleFormActive: false,
    whatsappChannel: 'https://whatsapp.com/channel/zenkaistore',
    instagramLink: 'https://instagram.com/zenkaistore',
    telegramLink: 'https://t.me/zenkaistore'
  }));

  // Sync to LocalStorage
  useEffect(() => { localStorage.setItem('zk3_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('zk3_orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('zk3_drops', JSON.stringify(drops)); }, [drops]);
  useEffect(() => { localStorage.setItem('zk3_coupons', JSON.stringify(coupons)); }, [coupons]);
  useEffect(() => { localStorage.setItem('zk3_tickets', JSON.stringify(tickets)); }, [tickets]);
  useEffect(() => { localStorage.setItem('zk3_faqs', JSON.stringify(faqs)); }, [faqs]);
  useEffect(() => { localStorage.setItem('zk3_bills', JSON.stringify(bills)); }, [bills]);
  useEffect(() => { localStorage.setItem('zk3_logs', JSON.stringify(logs)); }, [logs]);
  useEffect(() => { localStorage.setItem('zk3_settings', JSON.stringify(settings)); }, [settings]);

  // Shop Marketplace Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  // UI States
  const [activeProductDetail, setActiveProductDetail] = useState(null);
  const [preOrderProduct, setPreOrderProduct] = useState(null);
  const [preOrderForm, setPreOrderForm] = useState({ name: '', whatsapp: '', deliveryPoint: AGENT_LOCATION, quantity: 1, couponCode: '' });
  const [couponFeedback, setCouponFeedback] = useState({ applied: false, discount: 0, error: '' });
  const [orderSuccessDetails, setOrderSuccessDetails] = useState(null);

  const [trackOrderId, setTrackOrderId] = useState('');
  const [trackWhatsapp, setTrackWhatsapp] = useState('');
  const [trackResult, setTrackResult] = useState(null);
  const [trackAttempted, setTrackAttempted] = useState(false);

  const [contactForm, setContactForm] = useState({ name: '', whatsapp: '', message: '' });

  // Admin Forms
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productFormInput, setProductFormInput] = useState({ name: '', category: 'Anime', anime: 'Anime', price: 199, costPrice: 60, dropStock: 15, remainingStock: 15, description: '', badge: 'New', images: ['', '', '', ''], videoUrl: '', isPublished: true, gradient: 'from-zinc-800 to-zinc-900' });

  const [showDropForm, setShowDropForm] = useState(false);
  const [dropFormInput, setDropFormInput] = useState({ number: '', name: '', deliveryWeek: '', status: 'Scheduled' });

  const [showCouponForm, setShowCouponForm] = useState(false);
  const [couponFormInput, setCouponFormInput] = useState({ code: '', type: 'Percentage', value: 10, isSecret: false, isActive: true });

  const [showBillForm, setShowBillForm] = useState(false);
  const [billFormInput, setBillFormInput] = useState({ amount: 0, description: '' });

  const [replyTicketId, setReplyTicketId] = useState(null);
  const [replyText, setReplyText] = useState('');

  const [faqFormInput, setFaqFormInput] = useState({ question: '', answer: '' });

  const activeDrop = useMemo(() => drops.find(d => d.status === 'Live') || drops[0] || { name: 'Curse Collection', deliveryWeek: 'Pending', number: 'Drop #000' }, [drops]);

  // Timers
  const [timeLeft, setTimeLeft] = useState({ days: 4, hours: 14, minutes: 34, seconds: 57 });
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  };

  const addAuditLog = (action, metadata = '') => {
    const log = { id: `L-${Date.now()}`, user: currentUser?.name || 'System', action, date: new Date().toLocaleString(), metadata };
    setLogs(prev => [log, ...prev]);
  };

  // 100% SECURE LOGIN VIA REAL SUPABASE PROFILES TABLE
  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setLoginError('');

    try {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: adminEmailInput.trim(),
        password: adminPasswordInput
      });

      if (authError) throw authError;

      const { data: profile, error: profileError } = await supabase.from('profiles').select('*').eq('id', authData.user.id).single();

      if (profileError || !profile) {
        if (authData.user.email === 'anuragsikarwar703@gmail.com') {
          setCurrentUser({ id: authData.user.id, name: 'Anurag Sikarwar', role: 'owner', assignedLocation: 'All Operations' });
        } else if (authData.user.email === 'ayushman@zenkai.store') {
          setCurrentUser({ id: authData.user.id, name: AGENT_NAME, role: 'agent', assignedLocation: AGENT_LOCATION });
        } else {
           throw new Error("Security Error: User profile not mapped.");
        }
      } else {
        if (profile.role === 'agent' && profile.agent_id !== AGENT_ID) {
          await supabase.auth.signOut();
          throw new Error(`Unauthorized: You do not have permission for Website 3 (${AGENT_NAME}'s Portal).`);
        }
        setCurrentUser({ id: profile.id, name: profile.full_name, role: profile.role === 'owner' || profile.role === 'super_admin' ? 'owner' : 'agent', assignedLocation: profile.assigned_location });
      }

      setIsAdminLoggedIn(true);
      setAdminTab('dashboard');
      addAuditLog('LOGIN', 'Secure Node Accessed');
      addToast('Security Clearance Verified.', 'success');
    } catch (error) {
      setLoginError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    addAuditLog('LOGOUT', 'Node Disconnected');
    setIsAdminLoggedIn(false);
    setCurrentUser(null);
    setAdminEmailInput('');
    setAdminPasswordInput('');
    setPortal('customer');
  };

  const handleImageUpload = async (e, index) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { addToast('File exceeds 5MB limit.', 'error'); return; }
    const base64Str = await resizeImageToBase64(file);
    const newImages = [...productFormInput.images];
    newImages[index] = base64Str;
    setProductFormInput({ ...productFormInput, images: newImages });
    addToast(`Image ${index + 1} Attached.`, 'success');
  };

  const validateAndSubmitPreOrder = (e) => {
    e.preventDefault();
    const cleanWhatsapp = preOrderForm.whatsapp.replace(/\D/g, '');
    if (cleanWhatsapp.length !== 10) return addToast('WhatsApp must be exactly 10 digits.', 'error');
    if (preOrderProduct.remainingStock < preOrderForm.quantity) return addToast('Not enough stock available.', 'error');

    const orderId = `ZS-AYU-${Math.floor(100000 + Math.random() * 900000)}`;
    let totalVal = preOrderProduct.price * preOrderForm.quantity;
    if (couponFeedback.applied) totalVal = Math.max(0, totalVal - couponFeedback.discount);

    const activeDropObj = drops.find(d => d.status === 'Live') || drops[0];

    const newOrder = {
      orderId, agentId: AGENT_ID, customerName: preOrderForm.name, whatsappNumber: cleanWhatsapp,
      deliveryPoint: preOrderForm.deliveryPoint, productName: preOrderProduct.name,
      quantity: preOrderForm.quantity, totalPrice: totalVal, status: 'Pending', notes: '', createdAt: new Date().toISOString()
    };

    setOrders(prev => [newOrder, ...prev]);
    setProducts(prev => prev.map(p => p.id === preOrderProduct.id ? { ...p, remainingStock: p.remainingStock - preOrderForm.quantity } : p));
    setOrderSuccessDetails(newOrder);
    setPreOrderProduct(null);
  };

  const handleApplyCoupon = () => {
    const code = preOrderForm.couponCode.trim().toUpperCase();
    if(!code) return setCouponFeedback({ applied: false, discount: 0, error: 'Enter code' });
    const found = coupons.find(c => c.code.toUpperCase() === code);
    if (!found || !found.isActive) return setCouponFeedback({ applied: false, discount: 0, error: 'Invalid coupon' });
    
    const subtotal = preOrderProduct.price * preOrderForm.quantity;
    const discount = found.type === 'Percentage' ? Math.round((subtotal * found.value) / 100) : found.value;
    setCouponFeedback({ applied: true, discount, error: '' });
    addToast(`Coupon applied!`, 'success');
  };

  const handleTrackOrder = (e) => {
    e.preventDefault();
    setTrackAttempted(true);
    const cleanNum = trackWhatsapp.replace(/\D/g, '');
    const searchId = trackOrderId.trim().toUpperCase();
    
    const matched = orders.find(o => {
      const oId = o.orderId ? o.orderId.toUpperCase() : '';
      return oId === searchId && o.whatsappNumber === cleanNum;
    });
    
    setTrackResult(matched || null);
  };

  const handlePurgeData = () => {
    if (window.confirm("WARNING: This will permanently delete all order data. Have you downloaded the CSV?")) {
      setOrders([]);
      addAuditLog('DATA_PURGE', 'All orders deleted by Admin');
      addToast('System Data Purged Successfully.', 'success');
    }
  };

  // Admin Filtering
  const authorizedProducts = useMemo(() => currentUser?.role === 'owner' ? products : products.filter(p => p.agentId === AGENT_ID), [products, currentUser]);
  const authorizedOrders = useMemo(() => currentUser?.role === 'owner' ? orders : orders.filter(o => o.agentId === AGENT_ID), [orders, currentUser]);
  const unpaidBills = bills.filter(b => b.status === 'Unpaid' && b.agentId === AGENT_ID);

  // Shop Filtering
  const filteredMarketplaceProducts = products.filter(p => {
    if (!p.isPublished) return false;
    if (selectedCategory !== 'All' && p.anime !== selectedCategory) return false;
    if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  }).sort((a,b) => {
    if (sortBy === 'Price: Low to High') return a.price - b.price;
    if (sortBy === 'Price: High to Low') return b.price - a.price;
    return 0; // Newest
  });

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white font-sans antialiased flex flex-col justify-between selection:bg-[#E53935] pb-24 md:pb-0 relative">
      
      {/* TOASTS */}
      <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none">
        {toasts.map(t => (
          <div key={t.id} className={`p-4 rounded-xl shadow-2xl flex items-center gap-3 bg-zinc-900 border ${t.type === 'error' ? 'border-red-500/40 text-red-400' : 'border-emerald-500/40 text-emerald-400'} pointer-events-auto`}>
            <span className="text-sm font-semibold">{t.message}</span>
          </div>
        ))}
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-[#0D0D0D]/90 backdrop-blur-md border-b border-zinc-800/80 h-20 flex items-center justify-between px-6">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setPortal('customer'); setCustomerTab('home'); }}>
          <ZenkaiLogo className="h-10 sm:h-12 w-auto" />
        </div>

        <div className="flex items-center gap-3">
          {portal === 'customer' && (
            <nav className="hidden md:flex items-center gap-1 mr-4">
              {['home', 'shop', 'track', 'faq', 'contact', 'about'].map(item => (
                <button key={item} onClick={() => setCustomerTab(item)} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${customerTab === item ? 'bg-zinc-800 text-white border-b-2 border-red-500' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                  {item === 'shop' ? 'Shop Drops' : item === 'contact' ? 'Contact Helpdesk' : item === 'track' ? 'Track Order' : item === 'about' ? 'About Us' : item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </nav>
          )}

          {portal === 'customer' ? (
            <button onClick={() => setPortal('admin')} className="bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-xs font-black uppercase px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all">
              <SvgIcon name="settings" className="w-4 h-4 text-[#E53935]" />
              <span className="hidden sm:inline">Staff Portal</span>
            </button>
          ) : (
            <button onClick={() => setPortal('customer')} className="bg-[#E53935] hover:bg-red-600 text-white text-xs font-black uppercase px-4 py-2.5 rounded-xl transition-all shadow-md">
              <span>Store View</span>
            </button>
          )}
        </div>
      </header>

      {/* ========================================================
          PORTAL: CUSTOMER EXPERIENCE
          ======================================================== */}
      {portal === 'customer' && (
        <main className="flex-grow z-10">
          {settings.announcement && (
            <div className="w-full bg-[#E53935] text-white py-1.5 px-4 text-xs font-bold uppercase tracking-widest text-center overflow-hidden">
              <span className="inline-block animate-pulse">{settings.announcement}</span>
            </div>
          )}

          {customerTab === 'home' && (
            <div className="animate-fadeIn">
              <section className="relative py-16 sm:py-24 px-4 bg-gradient-to-br from-black via-zinc-950 to-red-950/40 overflow-hidden border-b border-zinc-800/60">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(229,57,53,0.1),transparent)]" />
                <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                  <div className="text-center md:text-left max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/10 border border-red-500/20 text-[#E53935] text-xs font-black uppercase tracking-widest mb-6">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" /> WEEKLY ANIME DROPS SYSTEM
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none mb-6">
                      Exclusive Anime <br /><span className="text-[#E53935]">Pre-Order Drops</span>
                    </h1>
                    <p className="text-zinc-400 text-base sm:text-lg mb-8 max-w-lg font-medium">Premium Pre-Order Anime Merchandise Platform. Zero Fake Stocks. Zero Online Scams. Just Pure Demand Sourcing.</p>
                    <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                      <button onClick={() => setCustomerTab('shop')} className="w-full sm:w-auto bg-[#E53935] hover:bg-red-600 text-white font-extrabold text-sm uppercase px-8 py-4 rounded-2xl transition-all shadow-lg">Explore Live Drop</button>
                      <button onClick={() => setCustomerTab('track')} className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-extrabold text-sm uppercase px-8 py-4 rounded-2xl transition-all">Track Pre-Order</button>
                    </div>
                  </div>

                  <div className="w-full max-w-md bg-zinc-950/80 border border-zinc-800/80 backdrop-blur-lg p-6 sm:p-8 rounded-3xl shadow-2xl relative">
                    <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest py-1.5 px-3.5 rounded-full shadow-lg">LIVE TIMER</div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-red-600/10 border border-red-500/20 flex items-center justify-center font-black text-red-500 text-lg">#1</div>
                      <div>
                        <h3 className="text-zinc-400 text-xs font-black uppercase tracking-widest">ACTIVE COLLECTION</h3>
                        <h2 className="text-xl font-bold text-white uppercase">{activeDrop.name}</h2>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2 mb-6">
                      {[{ val: timeLeft.days, unit: 'DAYS' }, { val: timeLeft.hours, unit: 'HRS' }, { val: timeLeft.minutes, unit: 'MINS' }, { val: timeLeft.seconds, unit: 'SECS' }].map((item, idx) => (
                        <div key={idx} className="bg-zinc-900 border border-zinc-850 p-3 rounded-2xl text-center">
                          <span className="block text-xl sm:text-2xl font-black text-[#E53935] font-mono leading-none">{String(item.val).padStart(2, '0')}</span>
                          <span className="block text-[8px] text-zinc-500 font-bold tracking-widest mt-1 uppercase">{item.unit}</span>
                        </div>
                      ))}
                    </div>
                    <div className="bg-zinc-900/40 border border-zinc-800/50 p-4 rounded-2xl mb-6 flex items-center justify-between">
                      <span className="text-xs text-zinc-400 font-bold">Estimated Delivery:</span>
                      <span className="text-xs text-white font-extrabold text-right">{activeDrop.deliveryWeek}</span>
                    </div>
                    <button onClick={() => setCustomerTab('shop')} className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-3.5 px-4 rounded-2xl border border-zinc-850 text-xs font-black uppercase tracking-widest transition-all">Browse All Live Drops</button>
                  </div>
                </div>
              </section>
              
              {settings.isGoogleFormActive && (
                <div className="max-w-4xl mx-auto px-4 mt-8">
                  <a href={settings.googleFormLink} target="_blank" rel="noreferrer" className="block w-full bg-zinc-900 border border-zinc-800 hover:border-red-500/50 p-4 rounded-2xl text-center text-sm font-black uppercase text-zinc-300 transition-all">
                    Can't find your favorite anime? <span className="text-red-500 underline">Submit a Merch Request Form Here!</span>
                  </a>
                </div>
              )}

              <section className="py-16 px-4 max-w-7xl mx-auto">
                <div className="text-center max-w-xl mx-auto mb-12">
                  <h2 className="text-xs font-black text-[#E53935] tracking-widest uppercase mb-3">CORE COOPERATION RULES</h2>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">WHY CHOOSE US</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { icon: '📦', title: 'WEEKLY DROP PRE-ORDERS', desc: 'No permanent overstocks. We manufacture only verified drop demands, reducing costs and providing premium products.' },
                    { icon: '🤝', title: 'ZERO ONLINE PAYMENT NEEDED', desc: 'Place your order securely without cards or UPI. All pre-orders are fulfilled entirely with Cash on Delivery.' },
                    { icon: '🏫', title: 'STUDENT-HUB DELIVERY POINTS', desc: `Deliveries scheduled directly at school gates and coaching institutes during weekly delivery days.` },
                    { icon: '🚫', title: 'NO ACCOUNT REQUIRED', desc: 'Submit your pre-order under 1 minute. Enter only your name and WhatsApp number.' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 hover:border-zinc-800 transition-all text-center md:text-left flex flex-col items-center md:items-start">
                      <span className="text-3xl block mb-4">{item.icon}</span>
                      <h4 className="text-base font-black text-white mb-2 uppercase tracking-wide">{item.title}</h4>
                      <p className="text-zinc-400 text-xs leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="py-8 max-w-7xl mx-auto px-4">
                <div className="text-center mb-8">
                  <h4 className="text-xs font-black text-[#E53935] tracking-widest uppercase">PROMO CAMPAIGNS</h4>
                  <h3 className="text-xl font-black text-white uppercase mt-1">ACTIVE COMMUNITY DISCOUNTS</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {coupons.filter(c => !c.isSecret && c.isActive).map((c, i) => (
                    <div key={i} className="p-5 bg-gradient-to-r from-red-950/20 to-black border border-red-900/30 rounded-2xl flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-zinc-500 font-extrabold uppercase">{c.name || 'Special Offer'}</span>
                        <div className="text-xl font-black text-white my-1">{c.type === 'Percentage' ? `${c.value}% OFF` : `₹${c.value} OFF`}</div>
                        <span className="text-[10px] text-[#E53935] font-black uppercase tracking-wider font-mono">USE CODE: {c.code}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="py-16 bg-zinc-950/40 border-y border-zinc-900 px-4">
                <div className="max-w-7xl mx-auto">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <h2 className="text-xs font-black text-[#E53935] tracking-widest uppercase">COLLECTION PREVIEW</h2>
                      <h3 className="text-2xl font-black text-white uppercase">HOT TRENDING ITEMS</h3>
                    </div>
                    <button onClick={() => setCustomerTab('shop')} className="text-xs font-black text-[#E53935] hover:underline uppercase">View All items</button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {products.filter(p => p.isPublished).slice(0, 4).map(product => (
                      <div key={product.id} className="group bg-zinc-950 border border-zinc-900 hover:border-zinc-800 rounded-2xl overflow-hidden flex flex-col justify-between transition-all">
                        <div className={`h-48 bg-gradient-to-br ${product.gradient || 'from-blue-600 to-indigo-700'} relative p-4 flex flex-col justify-between overflow-hidden`}>
                          {product.images?.[0] && <img src={product.images[0]} alt="img" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60" />}
                          <span className="bg-[#E53935] text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded self-start z-10">{product.badge || 'New'}</span>
                          <div className="flex justify-between items-end z-10 mt-auto">
                            <span className="bg-black/70 backdrop-blur-md text-[10px] font-extrabold text-white px-2 py-1 rounded">COD ONLY</span>
                            <span className="text-sm text-white font-extrabold">₹{product.price}</span>
                          </div>
                        </div>
                        <div className="p-5 flex-grow flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] text-zinc-500 font-black tracking-widest uppercase block mb-1">
                              {product.anime || 'Anime'}
                            </span>
                            <h4 className="font-extrabold text-sm text-zinc-200 line-clamp-2 uppercase tracking-wide leading-snug">{product.name}</h4>
                          </div>
                          <div className="grid grid-cols-2 gap-2 mt-4 relative z-20">
                            <button onClick={() => setActiveProductDetail(product)} className="bg-zinc-900 hover:bg-zinc-800 text-zinc-400 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all w-full pointer-events-auto">Specs</button>
                            <button disabled={product.remainingStock <= 0} onClick={() => setPreOrderProduct(product)} className="bg-[#E53935] hover:bg-red-600 text-white py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all w-full pointer-events-auto disabled:opacity-50">Pre-Order</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          )}

          {customerTab === 'shop' && (
            <div className="max-w-7xl mx-auto px-4 py-10 animate-fadeIn">
              <div className="mb-8 bg-zinc-950 border border-zinc-900 rounded-3xl p-6 flex flex-col gap-4">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-zinc-900 pb-4">
                  <div>
                    <span className="inline-block bg-[#E53935] text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded mb-2">LIVE DROPS ACTIVE CATALOG</span>
                    <h1 className="text-2xl font-black uppercase text-white">SHOP WEEKLY SELECTIONS</h1>
                  </div>
                  <input type="text" placeholder="Search products..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full md:max-w-xs bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-2xl text-xs font-bold focus:outline-none focus:border-[#E53935]" />
                </div>
                <div className="flex flex-wrap gap-2 justify-between items-center">
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => setSelectedCategory('All')} className={`px-4 py-2 rounded-xl text-xs font-bold uppercase ${selectedCategory === 'All' ? 'bg-[#E53935] text-white' : 'bg-zinc-900 text-zinc-400'}`}>All</button>
                    {['One Piece', 'Jujutsu Kaisen', 'Naruto', 'Solo Leveling'].map(cat => (
                      <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-4 py-2 rounded-xl text-xs font-bold uppercase ${selectedCategory === cat ? 'bg-[#E53935] text-white' : 'bg-zinc-900 text-zinc-400'}`}>{cat}</button>
                    ))}
                  </div>
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-zinc-900 text-white border border-zinc-800 px-4 py-2 rounded-xl text-xs font-bold focus:outline-none mt-4 md:mt-0">
                    <option value="Newest">Newest First</option>
                    <option value="Price: Low to High">Price: Low to High</option>
                    <option value="Price: High to Low">Price: High to Low</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {filteredMarketplaceProducts.map(p => (
                  <div key={p.id} className="group bg-zinc-950 border border-zinc-900 hover:border-zinc-800 rounded-2xl overflow-hidden flex flex-col justify-between transition-all">
                    <div className={`h-48 bg-gradient-to-br ${p.gradient || 'from-emerald-500 to-green-700'} relative p-4 flex flex-col justify-between overflow-hidden`}>
                      <span className="bg-[#E53935] text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded self-start z-10">{p.badge || 'Drop'}</span>
                      {p.images?.[0] && <img src={p.images[0]} alt="img" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 z-0" />}
                      <div className="flex justify-between items-end z-10 mt-auto">
                        <span className="bg-black/70 backdrop-blur-md text-[10px] font-extrabold text-white px-2 py-1 rounded">COD</span>
                        <span className="text-sm text-white font-extrabold">₹{p.price}</span>
                      </div>
                    </div>
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div className="mb-4">
                        <span className="text-[10px] text-zinc-500 font-black tracking-widest uppercase block mb-1">{p.anime || 'Anime'}</span>
                        <h4 className="font-extrabold text-sm text-zinc-200 line-clamp-2 uppercase tracking-wide">{p.name}</h4>
                        <span className="text-[10px] text-zinc-500 font-bold block mt-2">Available Stock: {p.remainingStock}/{p.dropStock} units</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-auto relative z-20">
                        <button onClick={() => setActiveProductDetail(p)} className="bg-zinc-900 hover:bg-zinc-800 text-zinc-400 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all w-full pointer-events-auto">Specs</button>
                        <button disabled={p.remainingStock <= 0} onClick={() => setPreOrderProduct(p)} className="bg-[#E53935] hover:bg-red-600 text-white py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all w-full pointer-events-auto disabled:opacity-50">Pre-Order</button>
                      </div>
                    </div>
                  </div>
                ))}
                {filteredMarketplaceProducts.length === 0 && (
                  <div className="col-span-full text-center py-20 text-zinc-500 font-bold uppercase">No products match your filters.</div>
                )}
              </div>
            </div>
          )}

          {customerTab === 'track' && (
            <div className="max-w-xl mx-auto px-4 py-16 animate-fadeIn">
              <div className="text-center mb-8">
                <span className="text-4xl block mb-2">🎒</span>
                <h1 className="text-3xl font-black uppercase tracking-tight text-white">Track Order Fulfillment</h1>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider max-w-sm mx-auto mt-2">Enter your pre-order coordinate ID and contact number.</p>
              </div>

              <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 sm:p-8 shadow-xl">
                <form onSubmit={handleTrackOrder} className="space-y-4">
                  <div>
                    <label className="block text-zinc-400 text-xs font-black uppercase tracking-widest mb-2">ORDER ID</label>
                    <input type="text" placeholder={`e.g. ZS-AYU-104`} value={trackOrderId} onChange={(e) => setTrackOrderId(e.target.value)} required className="w-full bg-zinc-900 border border-zinc-850 text-white px-4 py-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-all focus:outline-none placeholder:text-zinc-650" />
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-xs font-black uppercase tracking-widest mb-2">WHATSAPP CONTACT</label>
                    <input type="tel" placeholder="10-digit mobile number" value={trackWhatsapp} onChange={(e) => setTrackWhatsapp(e.target.value)} required className="w-full bg-zinc-900 border border-zinc-850 text-white px-4 py-4 rounded-xl text-sm font-bold transition-all focus:outline-none placeholder:text-zinc-650" />
                  </div>
                  <button type="submit" className="w-full bg-[#E53935] hover:bg-red-600 text-white font-extrabold text-sm uppercase tracking-widest py-4 rounded-xl transition-all shadow-md mt-2">VERIFY & LOCATE ORDER</button>
                </form>
              </div>

              {trackAttempted && (
                <div className="mt-8 animate-fadeIn">
                  {trackResult ? (
                    <div className="bg-zinc-950 border border-emerald-500/20 rounded-3xl p-6 shadow-2xl">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <span className="text-[10px] text-emerald-400 font-black uppercase tracking-widest block">ORDER FOUND</span>
                          <h3 className="text-lg font-black text-white uppercase mt-1">{trackResult.customerName}</h3>
                          <span className="text-zinc-400 text-xs font-semibold">{trackResult.deliveryPoint}</span>
                        </div>
                        <span className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-3 py-1 text-xs font-bold rounded-lg font-mono">{trackResult.orderId}</span>
                      </div>
                      <div className="border-t border-zinc-900 my-4" />
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between"><span className="text-zinc-500 font-bold uppercase">Item Claimed:</span> <span className="text-white font-extrabold">{trackResult.productName}</span></div>
                        <div className="flex justify-between"><span className="text-zinc-500 font-bold uppercase">Total Quantity:</span> <span className="text-white font-extrabold">{trackResult.quantity}</span></div>
                        <div className="flex justify-between"><span className="text-zinc-500 font-bold uppercase">Estimated Bill (COD):</span> <span className="text-red-500 font-extrabold">₹{trackResult.totalPrice}</span></div>
                        <div className="flex justify-between items-center"><span className="text-zinc-500 font-bold uppercase">Status:</span> <span className="bg-red-500/10 text-red-400 px-2.5 py-1 text-[10px] font-black uppercase rounded-full">{trackResult.status}</span></div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-zinc-950 border border-red-500/20 rounded-3xl p-6 text-center">
                      <span className="text-2xl">❌</span>
                      <h3 className="text-sm font-black text-white uppercase mt-2">Invalid Credentials Supplied</h3>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {customerTab === 'faq' && (
            <div className="max-w-4xl mx-auto px-4 py-16 animate-fadeIn">
              <div className="text-center mb-12">
                <h1 className="text-3xl font-black uppercase text-white mb-2">Help FAQ Center</h1>
              </div>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div key={faq.id} className="p-6 bg-zinc-950 border border-zinc-900 rounded-3xl text-left">
                    <h3 className="text-base font-black text-white mb-2 uppercase tracking-wide">Q: {faq.question}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed font-medium mt-2">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {customerTab === 'contact' && (
            <div className="max-w-5xl mx-auto px-4 py-16 animate-fadeIn">
              <div className="text-center mb-12">
                <h1 className="text-3xl font-black uppercase text-white mb-2">HELPDESK CHANNELS</h1>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">PROSPER BUSINESS SYSTEM HELPLINE DEPT</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase mb-2">OPERATIONS OFFICE</h3>
                    <p className="text-zinc-400 text-xs leading-relaxed font-semibold">Prosper Business Systems Gwalior dept.<br />Supporting local school and coaching center anime fans since launch.</p>
                  </div>
                  <div className="border-t border-zinc-900 pt-4" />
                  <div className="space-y-3">
                    <a href={settings.whatsappChannel} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-4 rounded-2xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 text-xs font-black uppercase text-zinc-300 transition-all"><span>💬 WhatsApp Community Channel</span></a>
                    <a href={settings.instagramLink} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-4 rounded-2xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 text-xs font-black uppercase text-zinc-300 transition-all"><span>📸 Instagram Updates</span></a>
                    <a href={settings.telegramLink} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-4 rounded-2xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 text-xs font-black uppercase text-zinc-300 transition-all"><span>✈️ Telegram Sourcing Community</span></a>
                  </div>
                </div>

                <div className="bg-zinc-950 border border-zinc-900 p-6 sm:p-8 rounded-3xl shadow-xl">
                  <h3 className="text-base font-black text-white uppercase tracking-wider mb-4">LAUNCH NEW SUPPORT TICKET</h3>
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    setTickets([{id: `TCK-${Date.now()}`, ...contactForm, status: 'Pending'}, ...tickets]);
                    setContactForm({name: '', whatsapp: '', message: ''});
                    addToast('Ticket Submitted!', 'success');
                  }} className="space-y-4">
                    <div>
                      <label className="block text-zinc-400 text-[10px] font-black uppercase tracking-widest mb-1">NAME</label>
                      <input type="text" placeholder="Your Name" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} required className="w-full bg-zinc-900 border border-zinc-850 text-white px-4 py-4 rounded-xl text-sm font-bold focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-zinc-400 text-[10px] font-black uppercase tracking-widest mb-1">WHATSAPP CONTACT</label>
                      <input type="tel" placeholder="10-digit number" value={contactForm.whatsapp} onChange={(e) => setContactForm({ ...contactForm, whatsapp: e.target.value })} required className="w-full bg-zinc-900 border border-zinc-850 text-white px-4 py-4 rounded-xl text-sm font-bold focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-zinc-400 text-[10px] font-black uppercase tracking-widest mb-1">PROBLEMS / SUGGESTIONS MESSAGE</label>
                      <textarea rows={4} placeholder="Type description..." value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} required className="w-full bg-zinc-900 border border-zinc-850 text-white p-4 rounded-xl text-sm font-bold focus:outline-none resize-none" />
                    </div>
                    <button type="submit" className="w-full bg-[#E53935] hover:bg-red-600 text-white py-4 rounded-xl font-extrabold text-sm uppercase transition-all shadow-md mt-2">SUBMIT TICKET CLAIM</button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {customerTab === 'about' && (
            <div className="max-w-3xl mx-auto px-4 py-16 animate-fadeIn text-center">
              <h1 className="text-3xl font-black uppercase text-white mb-6">About Zenkai Store</h1>
              <div className="bg-zinc-950 border border-zinc-900 p-8 rounded-3xl shadow-xl text-left space-y-4">
                <p className="text-zinc-300 text-sm leading-relaxed">ZENKAI STORE was established to bridge the gap between high-quality anime merchandise and local accessibility for students at {AGENT_LOCATION}.</p>
                <p className="text-zinc-300 text-sm leading-relaxed">Unlike traditional e-commerce sites that require complicated online payments or suffer from fake stock issues, Zenkai operates on a strict <strong className="text-white">Pre-Order & Cash-On-Delivery</strong> model. We manufacture and procure exactly what is demanded during our Weekly Drops, ensuring that every product ordered is fulfilled locally, safely, and transparently.</p>
                <div className="mt-6 pt-4 border-t border-zinc-900">
                  <p className="text-red-400 font-black uppercase text-xs tracking-widest">Authorized Agent: {AGENT_NAME}</p>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* ========================================================
          PORTAL: STAFF CONTROL CENTER (SECURE)
          ======================================================== */}
      {portal === 'admin' && (
        <main className="flex-grow animate-fadeIn z-10">
          {!isAdminLoggedIn ? (
            <div className="max-w-md mx-auto px-4 py-20 text-center">
              <div className="w-24 h-24 bg-zinc-900 border-2 border-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4 p-2 shadow-xl">
                <ZenkaiLogo className="h-10 w-auto" />
              </div>
              <h1 className="text-2xl font-black uppercase tracking-widest text-white mb-1">STAFF PORTAL ACCESS</h1>
              <p className="text-[#E53935] text-xs font-black tracking-widest uppercase mb-6">SECURE LOGIN NODE • {AGENT_LOCATION}</p>

              <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 sm:p-8 shadow-2xl relative text-left">
                {loginError && <div className="bg-red-950/40 border border-red-500/20 p-3 rounded-2xl text-red-400 text-xs font-black tracking-wider text-center mb-4 uppercase">{loginError}</div>}

                <form onSubmit={handleLogin} className="space-y-5">
                  <div>
                    <label className="block text-zinc-400 text-xs font-black uppercase tracking-widest mb-2">SUPABASE AUTH EMAIL</label>
                    <input type="email" required placeholder="ayushman@zenkai.store" value={adminEmailInput} onChange={(e) => setAdminEmailInput(e.target.value)} className="w-full bg-zinc-900/80 border border-zinc-800 focus:border-[#E53935] text-white px-4 py-4 rounded-xl text-sm font-bold focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-xs font-black uppercase tracking-widest mb-2">ACCESS PASSWORD</label>
                    <input type="password" required placeholder="••••••••" value={adminPasswordInput} onChange={(e) => setAdminPasswordInput(e.target.value)} className="w-full bg-zinc-900/80 border border-zinc-800 focus:border-[#E53935] text-white px-4 py-4 rounded-xl text-sm font-bold focus:outline-none" />
                  </div>
                  <button type="submit" disabled={authLoading} className="w-full bg-[#E53935] hover:bg-red-600 text-white font-extrabold text-sm uppercase tracking-widest py-4 rounded-xl transition-all disabled:opacity-50 mt-2">
                    {authLoading ? 'VERIFYING...' : 'VERIFY CLEARANCE'}
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
              
              <aside className="w-full lg:w-64 shrink-0 space-y-1 bg-zinc-950 border border-zinc-900 p-4 rounded-3xl h-fit">
                <div className="p-4 mb-4 bg-[#1a1111] border border-[#3b1c1c] rounded-2xl flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <div className="truncate">
                    <span className="text-[10px] font-black tracking-widest uppercase text-white block">{currentUser.name}</span>
                    <span className="text-[9px] font-bold text-red-500 uppercase tracking-widest">{currentUser.role}</span>
                  </div>
                </div>

                <div className="text-[10px] font-black text-zinc-500 tracking-widest uppercase mb-2 px-2 mt-4">ACTIVE BUSINESS HUB</div>
                <button onClick={() => setAdminTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${adminTab === 'dashboard' ? 'bg-[#E53935] text-white shadow-md' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                  <SvgIcon name="dashboard" className="w-4 h-4" /> <span>Executive Home</span>
                </button>
                <button onClick={() => setAdminTab('products')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${adminTab === 'products' ? 'bg-zinc-900 text-white border-l-2 border-[#E53935]' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                  <SvgIcon name="products" className="w-4 h-4" /> <span>Products Lib (PMS)</span>
                </button>
                <button onClick={() => setAdminTab('orders')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${adminTab === 'orders' ? 'bg-[#E53935] text-white shadow-md' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                  <SvgIcon name="orders" className="w-4 h-4" /> <span>Order Pipeline (OMS)</span>
                </button>
                <button onClick={() => setAdminTab('drops')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${adminTab === 'drops' ? 'bg-zinc-900 text-white border-l-2 border-[#E53935]' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                  <SvgIcon name="drops" className="w-4 h-4" /> <span>Weekly Drops (WDMS)</span>
                </button>
                <button onClick={() => setAdminTab('coupons')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${adminTab === 'coupons' ? 'bg-[#E53935] text-white shadow-md' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                  <SvgIcon name="coupons" className="w-4 h-4" /> <span>Coupons Manager</span>
                </button>
                <button onClick={() => setAdminTab('tickets')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${adminTab === 'tickets' ? 'bg-zinc-900 text-white border-l-2 border-[#E53935]' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                  <SvgIcon name="tickets" className="w-4 h-4" /> <span>Customer Problems</span>
                </button>
                <button onClick={() => setAdminTab('settings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${adminTab === 'settings' ? 'bg-[#E53935] text-white shadow-md' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                  <SvgIcon name="settings" className="w-4 h-4" /> <span>General Settings</span>
                </button>
                
                {currentUser.role === 'owner' && (
                  <>
                    <button onClick={() => setAdminTab('billing')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${adminTab === 'billing' ? 'bg-zinc-900 text-white border-l-2 border-[#E53935]' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                      <SvgIcon name="billing" className="w-4 h-4" /> <span>Agent Billing</span>
                    </button>
                    <button onClick={() => setAdminTab('export')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${adminTab === 'export' ? 'bg-zinc-900 text-white border-l-2 border-[#E53935]' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                      <SvgIcon name="export" className="w-4 h-4" /> <span>Data Export & Purge</span>
                    </button>
                    <button onClick={() => setAdminTab('logs')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${adminTab === 'logs' ? 'bg-zinc-900 text-white border-l-2 border-[#E53935]' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                      <SvgIcon name="logs" className="w-4 h-4" /> <span>System Logs</span>
                    </button>
                  </>
                )}

                <div className="border-t border-zinc-900 my-4 pt-4" />
                <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-xs font-bold text-[#E53935] uppercase hover:bg-red-950/20 rounded-xl transition-all">
                  Operator Logout
                </button>
              </aside>

              <section className="flex-grow min-w-0 bg-zinc-950 border border-zinc-900 rounded-3xl p-6 sm:p-8 shadow-xl">
                
                {adminTab === 'dashboard' && (
                  <div className="space-y-8 animate-fadeIn text-left">
                    <div>
                      <h1 className="text-3xl font-black uppercase tracking-tight text-white mb-1">{currentUser.name}'S EXECUTIVE TERMINAL</h1>
                      <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">PROSPER BUSINESS SYSTEM • {currentUser.role === 'owner' ? 'GWALIOR OPERATIONS' : currentUser.assignedLocation}</p>
                    </div>

                    <div className="flex gap-2">
                      <button className="bg-zinc-900 text-zinc-400 px-6 py-2 rounded-xl text-xs font-black uppercase">DAY</button>
                      <button className="bg-[#E53935] text-white px-6 py-2 rounded-xl text-xs font-black uppercase shadow-lg">WEEK</button>
                      <button className="bg-zinc-900 text-zinc-400 px-6 py-2 rounded-xl text-xs font-black uppercase">MONTH</button>
                    </div>

                    {currentUser.role === 'agent' && unpaidBills.length > 0 && (
                      <div className="bg-red-950/40 border border-red-500/50 p-4 rounded-2xl">
                        <h3 className="text-red-500 font-black uppercase tracking-widest text-sm mb-2">⚠️ ATTENTION: PENDING DUE TO OWNER</h3>
                        {unpaidBills.map(b => (
                          <div key={b.id} className="flex justify-between text-xs font-bold text-red-200">
                            <span>{b.description}</span>
                            <span>₹{b.amount}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-6 rounded-2xl bg-[#0f0a0a] border border-[#2a1515]">
                        <span className="text-[9px] font-black text-zinc-500 tracking-widest uppercase block mb-4">TOTAL PRE-ORDERS</span>
                        <span className="text-4xl font-black block text-[#E53935]">{authorizedOrders.length}</span>
                      </div>
                      <div className="p-6 rounded-2xl bg-[#0a0f0c] border border-[#152a1d]">
                        <span className="text-[9px] font-black text-zinc-500 tracking-widest uppercase block mb-4">REVENUE ESTIMATE</span>
                        <span className="text-4xl font-black block text-emerald-500">₹{authorizedOrders.reduce((a,c)=>a+c.totalPrice,0)}</span>
                      </div>
                      <div className="p-6 rounded-2xl bg-[#0a0d0f] border border-[#15232a]">
                        <span className="text-[9px] font-black text-zinc-500 tracking-widest uppercase block mb-4">NET PROFIT</span>
                        <span className="text-4xl font-black block text-sky-500">₹{currentUser.role === 'owner' ? authorizedOrders.reduce((a,c)=>a+c.totalPrice,0) - (authorizedOrders.length*60) : '---'}</span>
                      </div>
                      <div className="p-6 rounded-2xl bg-[#0f0e0a] border border-[#2a2615]">
                        <span className="text-[9px] font-black text-zinc-500 tracking-widest uppercase block mb-4">PENDING WORKFLOWS</span>
                        <span className="text-4xl font-black block text-amber-500">{authorizedOrders.filter(o => o.status === 'Pending').length}</span>
                      </div>
                    </div>

                    <div className="p-6 border border-zinc-800 rounded-2xl flex items-center justify-between flex-col md:flex-row gap-4">
                      <div>
                        <span className="bg-[#E53935] text-white text-[9px] font-black px-2 py-1 rounded">LIVE NOW</span>
                        <h3 className="text-xl font-black text-white mt-2 uppercase">{activeDrop.name} DROP</h3>
                        <p className="text-xs text-zinc-400 mt-1">Pre-orders close automatic at end-time target. Sourcing & logistics bundle automatically generated.</p>
                      </div>
                      <div className="flex gap-2">
                        <div className="bg-zinc-950 border border-zinc-900 p-3 rounded-xl text-center min-w-[60px]">
                          <span className="text-[#E53935] font-black text-lg block leading-none">{timeLeft.days}d</span>
                          <span className="text-[8px] text-zinc-500 uppercase mt-1 block">Days</span>
                        </div>
                        <div className="bg-zinc-950 border border-zinc-900 p-3 rounded-xl text-center min-w-[60px]">
                          <span className="text-[#E53935] font-black text-lg block leading-none">{timeLeft.hours}h</span>
                          <span className="text-[8px] text-zinc-500 uppercase mt-1 block">Hours</span>
                        </div>
                        <div className="bg-zinc-950 border border-zinc-900 p-3 rounded-xl text-center min-w-[60px]">
                          <span className="text-[#E53935] font-black text-lg block leading-none">{timeLeft.minutes}m</span>
                          <span className="text-[8px] text-zinc-500 uppercase mt-1 block">Mins</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {adminTab === 'products' && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-left">
                      <div>
                        <h1 className="text-2xl font-black uppercase text-white">Products Lib (PMS)</h1>
                        <p className="text-zinc-500 text-xs font-bold uppercase">MARKETPLACE MEDIA UPLOAD ENGINE</p>
                      </div>
                      <button onClick={() => {
                        setEditingProduct(null);
                        setProductFormInput({ name: '', category: 'cat-keychains', anime: 'Anime', price: 199, costPrice: 60, dropStock: 15, remainingStock: 15, description: '', badge: 'New', images: ['', '', '', ''], videoUrl: '', isPublished: true, gradient: 'from-zinc-800 to-zinc-900' });
                        setShowProductForm(true);
                      }} className="bg-[#E53935] hover:bg-red-600 text-white font-extrabold text-xs uppercase py-3 px-6 rounded-2xl">+ ADD PRODUCT</button>
                    </div>

                    {showProductForm && (
                      <div className="bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800 animate-slideIn text-left mb-6">
                        <h2 className="text-base font-black text-white uppercase mb-4">{editingProduct ? 'EDIT PRODUCT & ADD STOCK' : 'NEW PRODUCT LISTING'}</h2>
                        <form onSubmit={(e) => {
                          e.preventDefault();
                          const newProduct = { ...productFormInput, id: editingProduct ? editingProduct.id : `P-${Date.now()}`, agentId: AGENT_ID };
                          if (editingProduct) {
                            setProducts(products.map(p => p.id === newProduct.id ? newProduct : p));
                            addAuditLog('PRODUCT_EDITED', `Edited product: ${newProduct.name}`);
                          } else {
                            setProducts([newProduct, ...products]);
                            addAuditLog('PRODUCT_ADDED', `Added product: ${newProduct.name}`);
                          }
                          setShowProductForm(false);
                          addToast('Product saved successfully!', 'success');
                        }} className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-zinc-400 text-xs font-bold mb-1 uppercase">Product Name *</label>
                              <input type="text" required value={productFormInput.name} onChange={(e) => setProductFormInput({ ...productFormInput, name: e.target.value })} className="w-full bg-zinc-950 border border-zinc-850 p-3 rounded-xl text-xs font-bold text-white focus:outline-none" />
                            </div>
                            <div>
                              <label className="block text-zinc-400 text-xs font-bold mb-1 uppercase">Sells At Price (₹) *</label>
                              <input type="number" required value={productFormInput.price} onChange={(e) => setProductFormInput({ ...productFormInput, price: parseFloat(e.target.value) || 0 })} className="w-full bg-zinc-950 border border-zinc-850 p-3 rounded-xl text-xs font-bold text-white focus:outline-none" />
                            </div>
                            <div>
                              <label className="block text-zinc-400 text-xs font-bold mb-1 uppercase">Available Stock Level *</label>
                              <input type="number" required value={productFormInput.remainingStock} onChange={(e) => setProductFormInput({ ...productFormInput, remainingStock: parseInt(e.target.value) || 0 })} className="w-full bg-zinc-950 border border-zinc-850 p-3 rounded-xl text-xs font-bold text-white focus:outline-none" />
                            </div>
                            <div>
                              <label className="block text-zinc-400 text-xs font-bold mb-1 uppercase">Badge (e.g. Trending)</label>
                              <input type="text" value={productFormInput.badge} onChange={(e) => setProductFormInput({ ...productFormInput, badge: e.target.value })} className="w-full bg-zinc-950 border border-zinc-850 p-3 rounded-xl text-xs font-bold text-white focus:outline-none" />
                            </div>
                          </div>

                          <div className="space-y-3 mt-4 pt-3 border-t border-zinc-800 text-left">
                            <label className="block text-xs font-black text-red-400 uppercase tracking-widest">Marketplace Direct Media Upload</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {[0, 1].map(idx => (
                                <div key={idx} className="bg-zinc-950 p-3 rounded-xl border border-zinc-850">
                                  <label className="block text-[10px] font-bold text-zinc-400 mb-2 uppercase">{idx === 0 ? 'Primary Image' : `Gallery Image ${idx}`}</label>
                                  <div className="flex items-center gap-3">
                                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, idx)} className="w-full text-[10px] text-zinc-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-black file:bg-[#E53935] file:text-white cursor-pointer" />
                                    {productFormInput.images[idx] && <img src={productFormInput.images[idx]} alt="prev" className="w-10 h-10 rounded-md object-cover border border-zinc-800" />}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="text-left">
                            <label className="block text-zinc-400 text-xs font-bold mb-1 uppercase">Description *</label>
                            <textarea rows={3} required value={productFormInput.description} onChange={(e) => setProductFormInput({ ...productFormInput, description: e.target.value })} className="w-full bg-zinc-950 border border-zinc-850 p-3 rounded-xl text-xs font-bold resize-none text-white focus:outline-none" />
                          </div>
                          <div className="flex justify-end gap-2 mt-4">
                            <button type="button" onClick={() => setShowProductForm(false)} className="bg-zinc-900 text-zinc-400 py-2.5 px-6 rounded-xl text-xs font-bold uppercase">Cancel</button>
                            <button type="submit" className="bg-[#E53935] text-white py-2.5 px-6 rounded-xl text-xs font-black uppercase">Publish Product</button>
                          </div>
                        </form>
                      </div>
                    )}

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <tbody className="divide-y divide-zinc-900">
                          {authorizedProducts.map(p => (
                            <tr key={p.id} className="hover:bg-zinc-900/40">
                              <td className="p-4">
                                <span className="text-[10px] text-zinc-500 font-mono block">{p.id}</span>
                                <span className="font-extrabold text-sm text-white line-clamp-1 uppercase">{p.name}</span>
                              </td>
                              <td className="p-4">
                                <span className="block font-black text-white">₹{p.price}</span>
                                <span className="block text-[10px] text-zinc-500 font-bold">Stock: {p.remainingStock}</span>
                              </td>
                              <td className="p-4 text-right space-x-2">
                                <button onClick={() => { setEditingProduct(p); setProductFormInput(p); setShowProductForm(true); }} className="bg-zinc-900 text-zinc-300 py-1.5 px-3 rounded-lg font-bold">Edit/Stock</button>
                                <button onClick={() => { setProducts(products.filter(item => item.id !== p.id)); addAuditLog('PRODUCT_DELETED', p.id); }} className="bg-red-900/20 text-red-500 py-1.5 px-3 rounded-lg font-bold">Remove</button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {adminTab === 'orders' && (
                  <div className="space-y-6 animate-fadeIn text-left">
                    <div>
                      <h1 className="text-2xl font-black uppercase text-white">Order Pipeline (OMS)</h1>
                      <p className="text-zinc-500 text-xs font-bold uppercase">{currentUser.role === 'owner' ? 'All Operations' : AGENT_LOCATION} AUTHORIZED VIEW</p>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs text-white">
                        <tbody className="divide-y divide-zinc-900">
                          {authorizedOrders.map(o => (
                            <tr key={o.orderId} className="hover:bg-zinc-900/40">
                              <td className="p-4 font-mono font-bold text-zinc-300">
                                {o.orderId}<br/>
                                <span className="text-[10px] text-zinc-500">{new Date(o.createdAt).toLocaleDateString()}</span>
                              </td>
                              <td className="p-4 text-left">
                                <span className="font-extrabold text-base text-white block uppercase">{o.customerName}</span>
                                <span className="text-zinc-400 font-semibold block mt-1 text-[11px]">WhatsApp: {o.whatsappNumber}</span>
                                <span className="text-zinc-500 font-semibold block text-[10px]">Destination: {o.deliveryPoint}</span>
                                {o.notes && <p className="text-[10px] text-amber-500 mt-2 font-bold italic border-l-2 border-amber-500 pl-2">Notes: "{o.notes}"</p>}
                              </td>
                              <td className="p-4">
                                <span className="font-black text-xl text-white">₹{o.totalPrice}</span>
                                {o.discount > 0 && <span className="block text-[9px] text-emerald-500 font-bold uppercase mt-1">Discount Applied</span>}
                              </td>
                              <td className="p-4 text-right flex flex-col items-end gap-2">
                                <span className={`border px-2.5 py-1 text-[9px] font-black uppercase rounded-full ${o.status === 'Pending' ? 'bg-red-500/10 text-red-400 border-red-500/20' : o.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-zinc-800 text-zinc-300 border-zinc-700'}`}>{o.status}</span>
                                <select value={o.status} onChange={(e) => {
                                  setOrders(orders.map(order => order.orderId === o.orderId ? { ...order, status: e.target.value } : order));
                                  addAuditLog('ORDER_STATUS_CHANGED', `${o.orderId} -> ${e.target.value}`);
                                }} className="bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 p-2 rounded-lg focus:outline-none w-32">
                                  <option value="Pending">Pending</option>
                                  <option value="Confirmed">Confirmed</option>
                                  <option value="Packed">Packed</option>
                                  <option value="Ready">Ready</option>
                                  <option value="Delivered">Delivered</option>
                                  <option value="Cancelled">Cancelled</option>
                                </select>
                              </td>
                            </tr>
                          ))}
                          {authorizedOrders.length === 0 && (
                            <tr><td colSpan="4" className="p-4 text-center text-zinc-500">No orders found.</td></tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
                
                {adminTab === 'drops' && (
                  <div className="space-y-6 animate-fadeIn text-left">
                    <div className="flex justify-between items-center text-left">
                      <h1 className="text-2xl font-black uppercase text-white">Weekly Drops (WDMS)</h1>
                      <button onClick={() => setShowDropForm(true)} className="bg-[#E53935] hover:bg-red-600 text-white font-extrabold text-xs py-3 px-6 rounded-2xl">+ CREATE DROP</button>
                    </div>
                    {showDropForm && (
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        setDrops([{ id: `drop-${Date.now()}`, ...dropFormInput }, ...drops]);
                        setShowDropForm(false);
                        addToast('Drop Added!', 'success');
                      }} className="bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800 space-y-4 text-left">
                        <input type="text" required placeholder="Drop Code e.g. Drop #002" value={dropFormInput.number} onChange={(e) => setDropFormInput({ ...dropFormInput, number: e.target.value })} className="w-full bg-zinc-950 p-4 rounded-xl text-sm text-white focus:outline-none" />
                        <input type="text" required placeholder="Drop Title" value={dropFormInput.name} onChange={(e) => setDropFormInput({ ...dropFormInput, name: e.target.value })} className="w-full bg-zinc-950 p-4 rounded-xl text-sm text-white focus:outline-none" />
                        <input type="text" required placeholder="Delivery Week string" value={dropFormInput.deliveryWeek} onChange={(e) => setDropFormInput({ ...dropFormInput, deliveryWeek: e.target.value })} className="w-full bg-zinc-950 p-4 rounded-xl text-sm text-white focus:outline-none" />
                        <select value={dropFormInput.status} onChange={(e) => setDropFormInput({...dropFormInput, status: e.target.value})} className="w-full bg-zinc-950 p-4 rounded-xl text-sm text-white focus:outline-none">
                          <option value="Scheduled">Scheduled</option>
                          <option value="Live">Live</option>
                          <option value="Closed">Closed</option>
                        </select>
                        <div className="flex justify-end gap-2">
                          <button type="submit" className="bg-[#E53935] text-white text-xs py-3 px-6 rounded-xl font-bold">Save Drop</button>
                        </div>
                      </form>
                    )}
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {drops.map(d => (
                        <div key={d.id} className="p-6 bg-zinc-900/40 rounded-3xl border border-zinc-800 flex justify-between items-center">
                          <div>
                            <span className="text-[#E53935] text-[10px] uppercase font-black tracking-widest">{d.number}</span>
                            <h3 className="text-lg font-black uppercase text-white mt-1">{d.name}</h3>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-emerald-500/20">{d.status}</span>
                            <button onClick={() => setDrops(drops.filter(item => item.id !== d.id))} className="text-red-500 text-[10px] font-bold uppercase underline">Delete</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {adminTab === 'coupons' && (
                  <div className="space-y-6 animate-fadeIn text-left">
                    <div className="flex justify-between items-center text-left">
                      <h1 className="text-2xl font-black uppercase text-white">Coupons Manager</h1>
                      <button onClick={() => setShowCouponForm(true)} className="bg-[#E53935] hover:bg-red-600 text-white font-extrabold text-xs py-3 px-6 rounded-2xl">+ CREATE COUPON</button>
                    </div>
                    {showCouponForm && (
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        setCoupons([{ id: `C-${Date.now()}`, ...couponFormInput }, ...coupons]);
                        setShowCouponForm(false);
                        addToast('Coupon Created!', 'success');
                      }} className="bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800 space-y-4 text-left">
                        <input type="text" required placeholder="Coupon Code (e.g. ZENKAI10)" value={couponFormInput.code} onChange={(e) => setCouponFormInput({ ...couponFormInput, code: e.target.value.toUpperCase() })} className="w-full bg-zinc-950 p-4 rounded-xl text-sm text-white focus:outline-none border border-zinc-800" />
                        <div className="grid grid-cols-2 gap-4">
                          <select value={couponFormInput.type} onChange={e => setCouponFormInput({...couponFormInput, type: e.target.value})} className="w-full bg-zinc-950 p-4 rounded-xl text-sm text-white focus:outline-none border border-zinc-800">
                            <option value="Percentage">Percentage %</option>
                            <option value="Fixed">Fixed ₹</option>
                          </select>
                          <input type="number" required placeholder="Value" value={couponFormInput.value} onChange={(e) => setCouponFormInput({ ...couponFormInput, value: parseFloat(e.target.value)||0 })} className="w-full bg-zinc-950 p-4 rounded-xl text-sm text-white focus:outline-none border border-zinc-800" />
                        </div>
                        <label className="flex items-center gap-2 text-[11px] font-bold text-zinc-400 mt-2">
                          <input type="checkbox" checked={couponFormInput.isSecret} onChange={e => setCouponFormInput({...couponFormInput, isSecret: e.target.checked})} className="accent-[#E53935] w-4 h-4" />
                          Make this a SECRET coupon (Hide from public store banner)
                        </label>
                        <div className="flex justify-end gap-2 pt-2">
                          <button type="submit" className="bg-[#E53935] text-white text-xs py-3 px-6 rounded-xl font-bold uppercase">Save Coupon</button>
                        </div>
                      </form>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {coupons.map(c => (
                        <div key={c.id} className="p-6 bg-[#110a0a] rounded-3xl border border-[#2a1515] flex flex-col justify-between">
                          <div className="flex justify-between items-start mb-4">
                            <span className="text-[#E53935] text-xs font-black font-mono tracking-widest bg-red-500/10 px-3 py-1 rounded-lg">{c.code}</span>
                            <div className="flex gap-3 text-[10px] font-black uppercase text-zinc-500">
                              <button onClick={() => setCoupons(coupons.filter(item => item.id !== c.id))} className="hover:text-red-500 text-red-900">DELETE</button>
                            </div>
                          </div>
                          <h3 className="text-xl font-black text-white">{c.type === 'Percentage' ? `${c.value}% OFF` : `₹${c.value} OFF`}</h3>
                          <div className="mt-4 flex items-center gap-2 text-[9px] font-bold text-zinc-500 uppercase tracking-widest">
                            <span>STATUS: {c.isActive ? 'ACTIVE' : 'INACTIVE'}</span>
                            <span>•</span>
                            <span className={c.isSecret ? 'text-amber-500' : 'text-sky-500'}>{c.isSecret ? 'SECRET' : 'PUBLIC'}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {adminTab === 'tickets' && (
                  <div className="space-y-6 animate-fadeIn text-left">
                    <h1 className="text-2xl font-black uppercase text-white">Customer Queries</h1>
                    <div className="space-y-4">
                      {tickets.map(t => (
                        <div key={t.id} className="p-6 bg-zinc-900/60 border border-zinc-800 rounded-3xl">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="bg-zinc-850 text-zinc-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md">{t.id}</span>
                              <h3 className="text-base font-black text-white uppercase mt-2">{t.name} (WA: {t.whatsapp})</h3>
                              <p className="text-zinc-300 text-sm font-medium mt-2 italic bg-zinc-900/50 p-3 rounded-xl border-l-2 border-red-500">"{t.message}"</p>
                            </div>
                            <span className={`text-[9px] font-black uppercase px-2 py-1 rounded ${t.status === 'Answered' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>{t.status}</span>
                          </div>
                          
                          {t.replyText ? (
                            <div className="mt-4 bg-zinc-950 p-4 rounded-xl border border-zinc-800">
                              <span className="text-[9px] text-zinc-500 font-black uppercase tracking-widest block mb-2">YOUR REPLY:</span>
                              <p className="text-sm text-emerald-400 font-bold">{t.replyText}</p>
                            </div>
                          ) : (
                            <div className="mt-4">
                              {replyTicketId === t.id ? (
                                <div className="space-y-2">
                                  <textarea value={replyText} onChange={e => setReplyText(e.target.value)} placeholder="Type reply here to log..." className="w-full bg-zinc-950 p-3 rounded-xl text-xs text-white focus:outline-none resize-none border border-zinc-800" rows={3}></textarea>
                                  <div className="flex gap-2">
                                    <button onClick={() => {
                                      setTickets(tickets.map(item => item.id === t.id ? { ...item, status: 'Answered', replyText } : item));
                                      setReplyTicketId(null);
                                      setReplyText('');
                                      addToast('Reply Logged.', 'success');
                                    }} className="bg-[#E53935] text-white text-[10px] font-black uppercase px-4 py-3 rounded-lg tracking-wider">Save Reply</button>
                                    <button onClick={() => setReplyTicketId(null)} className="bg-zinc-800 text-white text-[10px] font-black uppercase px-4 py-3 rounded-lg tracking-wider">Cancel</button>
                                  </div>
                                </div>
                              ) : (
                                <div className="flex gap-2 mt-4">
                                  <button onClick={() => setReplyTicketId(t.id)} className="bg-zinc-800 text-white text-[10px] font-black uppercase px-4 py-2.5 rounded-lg tracking-wider transition-all hover:bg-zinc-700">Answer Query</button>
                                  <button onClick={() => setTickets(tickets.filter(item => item.id !== t.id))} className="text-red-500 text-[10px] font-black uppercase px-4 py-2.5 rounded-lg tracking-wider hover:underline">Delete</button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* GENERAL SETTINGS - ALLOWED FOR AGENT TOO! */}
                {adminTab === 'settings' && (
                  <div className="space-y-8 animate-fadeIn text-left">
                    <h1 className="text-2xl font-black uppercase text-white">General Settings & Store Configuration</h1>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="p-6 bg-zinc-900/40 border border-zinc-850 rounded-3xl space-y-6">
                        <div>
                          <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2">ANNOUNCEMENT TEXT</h3>
                          <input type="text" value={settings.announcement} onChange={(e) => setSettings({ ...settings, announcement: e.target.value })} className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-2xl text-xs font-bold text-white focus:outline-none" />
                        </div>
                        
                        <div className="border-t border-zinc-800 pt-6">
                          <div className="flex justify-between items-center mb-3">
                            <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">GOOGLE MERCH DEMAND FORM LINK</h3>
                          </div>
                          <input type="text" value={settings.googleFormLink} onChange={(e) => setSettings({ ...settings, googleFormLink: e.target.value })} className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-2xl text-xs font-bold text-white focus:outline-none mb-3" />
                          <select value={settings.isGoogleFormActive ? "ON" : "OFF"} onChange={e => setSettings({...settings, isGoogleFormActive: e.target.value === "ON"})} className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-2xl text-xs font-bold text-zinc-300 focus:outline-none">
                            <option value="OFF">OFF (Hide Google Forms link on client banner)</option>
                            <option value="ON">ON (Show link to customers)</option>
                          </select>
                        </div>

                        <div className="border-t border-zinc-800 pt-6 space-y-4">
                          <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">SOCIAL COMMUNITY LINKS (REDIRECTIONS)</h3>
                          <div>
                            <label className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">WhatsApp Channel / Community</label>
                            <input type="text" value={settings.whatsappChannel} onChange={(e) => setSettings({ ...settings, whatsappChannel: e.target.value })} className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-2xl text-xs font-bold text-white focus:outline-none" />
                          </div>
                          <div>
                            <label className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Instagram Profile Link</label>
                            <input type="text" value={settings.instagramLink} onChange={(e) => setSettings({ ...settings, instagramLink: e.target.value })} className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-2xl text-xs font-bold text-white focus:outline-none" />
                          </div>
                          <div>
                            <label className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Telegram Channel Link</label>
                            <input type="text" value={settings.telegramLink} onChange={(e) => setSettings({ ...settings, telegramLink: e.target.value })} className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-2xl text-xs font-bold text-white focus:outline-none" />
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-zinc-900/40 border border-zinc-850 rounded-3xl">
                        <div className="flex justify-between items-center mb-6">
                          <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">STORE FAQS DYNAMIC MODULE</h3>
                          <button onClick={() => {
                            if(!faqFormInput.question) return;
                            setFaqs([{id: `FAQ-${Date.now()}`, ...faqFormInput}, ...faqs]);
                            setFaqFormInput({question: '', answer: ''});
                          }} className="text-[#E53935] text-[10px] font-black uppercase hover:underline">+ CREATE FAQ</button>
                        </div>
                        
                        <div className="space-y-3 mb-6 bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                          <input type="text" placeholder="Question..." value={faqFormInput.question} onChange={e => setFaqFormInput({...faqFormInput, question: e.target.value})} className="w-full bg-transparent text-sm font-bold text-white focus:outline-none border-b border-zinc-800 pb-2" />
                          <textarea rows="2" placeholder="Answer..." value={faqFormInput.answer} onChange={e => setFaqFormInput({...faqFormInput, answer: e.target.value})} className="w-full bg-transparent text-sm font-medium text-zinc-400 focus:outline-none resize-none pt-2"></textarea>
                        </div>

                        <div className="space-y-3">
                          {faqs.map(f => (
                            <div key={f.id} className="flex justify-between items-center py-3 border-b border-zinc-800/50">
                              <span className="text-xs font-bold text-zinc-300 w-3/4 truncate">{f.question}</span>
                              <button onClick={() => setFaqs(faqs.filter(item => item.id !== f.id))} className="text-[10px] text-red-500 font-black uppercase">DELETE</button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-6 col-span-1 lg:col-span-2">
                        <button onClick={() => addToast('Store Configuration Saved.', 'success')} className="w-full bg-[#E53935] text-white px-4 py-4 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg">Save Global Configuration</button>
                      </div>
                    </div>
                  </div>
                )}

                {/* OWNER EXCLUSIVES */}
                {adminTab === 'billing' && currentUser.role === 'owner' && (
                  <div className="space-y-6 animate-fadeIn text-left">
                    <div className="flex justify-between items-center text-left">
                      <h1 className="text-2xl font-black uppercase text-white">Agent Billing Management</h1>
                      <button onClick={() => setShowBillForm(true)} className="bg-[#E53935] hover:bg-red-600 text-white font-extrabold text-xs py-3 px-6 rounded-2xl shadow-lg">+ ISSUE BILL TO AGENT</button>
                    </div>
                    {showBillForm && (
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        setBills([{ id: `B-${Date.now()}`, agentId: AGENT_ID, ...billFormInput, status: 'Unpaid' }, ...bills]);
                        setShowBillForm(false);
                        addToast('Bill Issued to Agent successfully.', 'success');
                      }} className="bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800 space-y-4 text-left">
                        <input type="number" required placeholder="Amount to charge (₹)" value={billFormInput.amount} onChange={(e) => setBillFormInput({ ...billFormInput, amount: parseFloat(e.target.value) || 0 })} className="w-full bg-zinc-950 p-4 rounded-xl text-sm text-white focus:outline-none border border-zinc-800" />
                        <input type="text" required placeholder="Description (e.g. Monthly Stock Procurement)" value={billFormInput.description} onChange={(e) => setBillFormInput({ ...billFormInput, description: e.target.value })} className="w-full bg-zinc-950 p-4 rounded-xl text-sm text-white focus:outline-none border border-zinc-800" />
                        <div className="flex justify-end gap-2">
                          <button type="submit" className="bg-[#E53935] text-white text-xs py-3 px-6 rounded-xl font-bold tracking-widest uppercase">Issue Bill</button>
                        </div>
                      </form>
                    )}
                    <div className="space-y-4">
                      {bills.map(b => (
                        <div key={b.id} className="p-6 bg-zinc-900/40 rounded-3xl border border-zinc-800 flex justify-between items-center">
                          <div>
                            <span className="text-[#E53935] text-[10px] font-black block mb-1 uppercase tracking-widest">ISSUED TO: {AGENT_NAME}</span>
                            <h3 className="text-lg font-black text-white">{b.description}</h3>
                            <span className="text-2xl font-black text-white mt-1 block">₹{b.amount}</span>
                          </div>
                          <div className="flex flex-col items-end gap-3">
                            <span className={`text-[10px] px-4 py-1.5 rounded-full font-black uppercase tracking-widest ${b.status === 'Unpaid' ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30'}`}>{b.status}</span>
                            {b.status === 'Unpaid' && (
                              <button onClick={() => setBills(bills.map(item => item.id === b.id ? {...item, status: 'Paid'} : item))} className="text-[10px] font-black text-zinc-500 hover:text-white uppercase underline">Mark as Paid</button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {adminTab === 'export' && currentUser.role === 'owner' && (
                  <div className="space-y-6 animate-fadeIn text-left">
                    <h1 className="text-2xl font-black uppercase text-white">Data Export & System Purge</h1>
                    <div className="bg-zinc-900/40 p-8 rounded-3xl border border-zinc-800 space-y-8">
                      <div>
                        <h3 className="text-base font-black text-white uppercase mb-2">1. Download Website Data</h3>
                        <p className="text-sm text-zinc-400 mb-4 max-w-xl">Export all customer details, bill amounts, and monthly operations into a secure CSV format.</p>
                        <button onClick={() => {
                            const exportData = orders.map(o => ({ "Order ID": o.orderId, "Customer": o.customerName, "WhatsApp": o.whatsappNumber, "Product": o.productName, "Qty": o.quantity, "Total": o.totalPrice, "Status": o.status, "Date": o.createdAt }));
                            if (exportData.length === 0) return addToast('No data to export', 'error');
                            const headers = Object.keys(exportData[0]).join(',');
                            const rows = exportData.map(row => Object.values(row).map(val => `"${String(val).replace(/"/g, '""')}"`).join(','));
                            const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
                            const link = document.createElement('a'); link.href = encodeURI(csvContent); link.download = `ZENKAI_EXPORT_${new Date().getTime()}.csv`;
                            document.body.appendChild(link); link.click(); document.body.removeChild(link);
                            addAuditLog('DATA_EXPORTED', 'Admin downloaded system CSV');
                        }} className="bg-zinc-800 hover:bg-zinc-700 text-white font-extrabold text-xs py-4 px-8 rounded-2xl transition-all shadow-md uppercase tracking-widest">Download Full CSV Report</button>
                      </div>
                      <div className="border-t border-zinc-800/80 pt-8">
                        <h3 className="text-base font-black text-red-500 uppercase mb-2">2. Purge System Data</h3>
                        <p className="text-sm text-zinc-400 mb-4 max-w-xl">Warning: This automatically deletes all order records permanently. Ensure you have downloaded your data first.</p>
                        <button onClick={handlePurgeData} className="bg-red-950/40 border border-red-900 hover:bg-red-900 text-red-500 hover:text-white font-extrabold text-xs py-4 px-8 rounded-2xl transition-all uppercase tracking-widest">Delete Monthly Data</button>
                      </div>
                    </div>
                  </div>
                )}

                {adminTab === 'logs' && currentUser.role === 'owner' && (
                  <div className="space-y-6 animate-fadeIn text-left">
                    <h1 className="text-2xl font-black uppercase text-white">System Audit & Action Logs</h1>
                    <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                      {logs.map(log => (
                        <div key={log.id} className="p-5 bg-zinc-900/40 border border-zinc-850 rounded-2xl flex justify-between text-xs">
                          <div>
                            <span className="font-extrabold text-white block uppercase text-sm mb-1">{log.user}</span>
                            <span className="text-zinc-400 font-medium block">{log.action} {log.metadata && `- ${log.metadata}`}</span>
                          </div>
                          <span className="text-zinc-600 font-bold font-mono text-right">{log.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </section>
            </div>
          )}
        </main>
      )}

      {/* MOBILE BOTTOM NAVIGATION (Fixed Touch Area) */}
      {portal === 'customer' && (
        <div className="fixed bottom-0 left-0 right-0 z-[60] bg-[#0A0A0A] border-t border-zinc-900 md:hidden pb-safe">
          <div className="flex items-center justify-around h-[70px] px-2">
            {[
              { id: 'home', icon: 'home_icon', label: 'Home' },
              { id: 'shop', icon: 'shop_icon', label: 'Shop' },
              { id: 'track', icon: 'track_icon', label: 'Track' },
              { id: 'contact', icon: 'help_icon', label: 'Help' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setCustomerTab(tab.id)}
                className={`flex flex-col items-center justify-center w-full h-full transition-all ${
                  customerTab === tab.id ? 'text-[#E53935] font-black' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <SvgIcon name={tab.icon} className="w-6 h-6 mb-1 pointer-events-none" />
                <span className="text-[10px] font-black uppercase tracking-wider block text-center pointer-events-none">
                  {tab.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* PRODUCT MODAL WITH IMAGE GALLERY */}
      {activeProductDetail && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn text-left">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative">
            <button onClick={() => setActiveProductDetail(null)} className="absolute top-4 right-4 bg-zinc-900 text-zinc-400 hover:text-white p-2 rounded-full z-10">✕</button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="space-y-3">
                <div className={`h-48 w-full bg-zinc-900 rounded-2xl flex items-center justify-center overflow-hidden relative`}>
                  {activeProductDetail.images?.[0] ? <img src={activeProductDetail.images[0]} alt="primary" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-80" /> : <span className="text-zinc-650 text-xs font-black relative z-10">NO MEDIA</span>}
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tight text-white mt-1">{activeProductDetail?.name}</h2>
                  <span className="text-2xl font-black text-[#E53935] block mt-2">₹{activeProductDetail?.price}</span>
                </div>
                <div className="flex gap-2 pt-2">
                  <button onClick={() => setActiveProductDetail(null)} className="w-1/2 bg-zinc-900 text-zinc-400 py-3 rounded-xl text-xs font-bold uppercase">Back</button>
                  <button onClick={() => { setPreOrderProduct(activeProductDetail); setActiveProductDetail(null); }} className="w-1/2 bg-[#E53935] text-white py-3 rounded-xl text-xs font-black uppercase">Pre-Order</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 1-MINUTE FAST PRE-ORDER MODAL */}
      {preOrderProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn text-left">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button onClick={() => setPreOrderProduct(null)} className="absolute top-4 right-4 bg-zinc-900 text-zinc-400 p-2 rounded-full z-10">✕</button>
            
            <div className="text-center mb-4 mt-2">
              <span className="bg-red-500/20 text-red-500 text-[10px] font-black uppercase px-2 py-1 rounded inline-block mb-2">1-Minute Fast Secure Pre-Order</span>
              <h2 className="text-xl font-black uppercase text-white mt-1">Checkout Pre-Order</h2>
              <p className="text-zinc-400 text-[10px] font-bold uppercase mt-1 line-clamp-1">Item: {preOrderProduct?.name}</p>
            </div>

            <form onSubmit={validateAndSubmitPreOrder} className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-zinc-500 uppercase mb-1">YOUR FULL NAME</label>
                <input type="text" required placeholder="e.g. Anurag Singh Sikarwar" value={preOrderForm.name} onChange={(e) => setPreOrderForm({ ...preOrderForm, name: e.target.value })} className="w-full bg-zinc-900 text-white px-4 py-3 rounded-xl text-sm font-semibold focus:outline-none" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-zinc-500 uppercase mb-1">WHATSAPP CONTACT NUMBER</label>
                <input type="tel" required placeholder="10-digit mobile number" value={preOrderForm.whatsapp} onChange={(e) => setPreOrderForm({ ...preOrderForm, whatsapp: e.target.value })} className="w-full bg-zinc-900 text-white px-4 py-3 rounded-xl text-sm font-semibold focus:outline-none" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-zinc-500 uppercase mb-1">DISPATCH LANDMARK HUB</label>
                <select value={preOrderForm.deliveryPoint} onChange={(e) => setPreOrderForm({ ...preOrderForm, deliveryPoint: e.target.value })} className="w-full bg-zinc-900 text-white px-4 py-3 rounded-xl text-sm font-semibold focus:outline-none">
                  <option value={AGENT_LOCATION}>{AGENT_LOCATION}</option>
                  <option value="Other">Other Hub</option>
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-black text-zinc-500 uppercase mb-1">QUANTITY</label>
                  <input type="number" min="1" max={preOrderProduct.remainingStock} value={preOrderForm.quantity} onChange={(e) => setPreOrderForm({ ...preOrderForm, quantity: Math.max(1, parseInt(e.target.value) || 1) })} className="w-full bg-zinc-900 text-white px-4 py-3 rounded-xl text-sm font-semibold focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-zinc-500 uppercase mb-1">COUPON CODE (OPTIONAL)</label>
                  <div className="flex gap-1">
                    <input type="text" placeholder="CODE" value={preOrderForm.couponCode} onChange={(e) => { setPreOrderForm({ ...preOrderForm, couponCode: e.target.value }); setCouponFeedback({ applied: false, discount: 0, error: '' }); }} className="w-full bg-zinc-900 text-white px-2 py-3 rounded-xl text-xs font-semibold uppercase focus:outline-none" />
                    <button type="button" onClick={handleApplyCoupon} className="bg-zinc-800 text-zinc-300 px-3 rounded-xl text-[10px] font-black uppercase">Apply</button>
                  </div>
                </div>
              </div>
              <button type="submit" className="w-full bg-[#E53935] text-white font-extrabold text-xs uppercase py-4 rounded-2xl shadow-lg mt-2">SUBMIT C.O.D ORDER</button>
            </form>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      {orderSuccessDetails && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn text-center">
          <div className="bg-zinc-950 border border-emerald-500/30 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl">
            <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold">✓</div>
            <h2 className="text-2xl font-black uppercase text-white mb-2">Pre-Order Sourced!</h2>
            <div className="bg-zinc-900 p-4 rounded-2xl mb-6">
              <span className="text-[10px] text-zinc-500 font-extrabold uppercase block">TRACKING ID</span>
              <span className="text-xl font-black text-red-500 font-mono block">{orderSuccessDetails?.orderId}</span>
            </div>
            <button onClick={() => setOrderSuccessDetails(null)} className="w-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-extrabold text-xs uppercase py-4 rounded-2xl transition-all">Dismiss</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
}