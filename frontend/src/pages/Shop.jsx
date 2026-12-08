import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle,
  Factory,
  GraduationCap,
  HeartPulse,
  MessageCircle,
  Package,
  X,
} from 'lucide-react';
import api from '../api/axiosClient';
import WhatsAppButton from '../components/WhatsAppButton';
import { getStoredToken } from '../utils/auth';

const WHATSAPP_PHONE = "919890915839";

const FABRIC_FALLBACK_IMAGES = [
  '/images/school-uniform.jpg',
  '/images/groupschool-uniform.jpg',
  '/images/corporate-uniform.jpg',
  '/images/hospitalityuniforms.jpg',
  '/images/medicaluniforms.jpg',
  '/images/industrialuniforms.jpg',
  '/images/premiumuniforms.jpg',
  '/images/fabrics-textile.webp',
  '/images/fabric_logo_generic.png',
];

const getProductFallbackImage = (product = {}) => {
  const haystack = `${product.name || ''} ${product.title || ''} ${product.category || ''} ${product.quality || ''}`.toLowerCase();

  if (haystack.includes('school') || haystack.includes('college') || haystack.includes('uniform')) {
    return '/images/school-uniform.jpg';
  }
  if (haystack.includes('corporate')) {
    return '/images/corporate-uniform.jpg';
  }
  if (haystack.includes('hospital') || haystack.includes('medical')) {
    return '/images/medicaluniforms.jpg';
  }
  if (haystack.includes('industrial') || haystack.includes('workwear')) {
    return '/images/industrialuniforms.jpg';
  }
  if (haystack.includes('premium') || haystack.includes('fashion')) {
    return '/images/premiumuniforms.jpg';
  }
  if (haystack.includes('fabric') || haystack.includes('textile')) {
    return '/images/fabrics-textile.webp';
  }

  return FABRIC_FALLBACK_IMAGES[0];
};

const createFallbackEnquiryEmail = (phone) => {
  const digits = String(phone || "").replace(/\D/g, "") || "customer";
  return `shop-enquiry-${digits}@example.com`;
};

const buildEnquiryMessage = (product, enquiryForm) => {
  const lines = [
    "Shop Enquiry",
    `Product: ${product?.name || "General Product"}`,
    `Name: ${enquiryForm.name.trim()}`,
    `Phone: ${enquiryForm.phone.trim()}`,
  ];

  if (enquiryForm.company.trim()) {
    lines.push(`Company Name: ${enquiryForm.company.trim()}`);
  }
  if (enquiryForm.qualityAndShade.trim()) {
    lines.push(`Quality and Shade: ${enquiryForm.qualityAndShade.trim()}`);
  }
  if (enquiryForm.message.trim()) {
    lines.push(`Message/Enquiry: ${enquiryForm.message.trim()}`);
  }

  return lines.join("\n");
};

export default function Shop({ mode = 'light' }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  const [selectedEnquiryProduct, setSelectedEnquiryProduct] = useState(null);
  const [selectedDetailProduct, setSelectedDetailProduct] = useState(null);
  const [enquiryLoading, setEnquiryLoading] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    phone: '',
    message: '',
    company: '',
    qualityAndShade: '',
  });

  const darkMode = mode === 'dark';

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const response = await Promise.race([
        api.get('/api/readymade-products'),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Request timeout')), 5000)
        )
      ]);

      const productsWithDefaults = (response.data || []).map(product => ({
        ...product,
        quality: product.quality || product.category || 'Uniform',
        minOrder: Number.parseInt(product.quantity?.split(' ')[0], 10) || null,
        price: Number.parseInt(product.price, 10) || null,
        image: product.image || getProductFallbackImage(product)
      }));

      setProducts(productsWithDefaults);
    } catch (err) {
      console.error('Failed to load uniform products:', err);
      setProducts([]);
      setError('We couldn’t load the uniform collection. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    const fetchUserData = async () => {
      const token = getStoredToken('user');
      if (!token) return;

      try {
        const res = await api.get('/users/me');
        setEnquiryForm((prev) => ({
          ...prev,
          name: res.data.name || prev.name,
          phone: res.data.phone || prev.phone,
          company: res.data.company_name || prev.company,
        }));
      } catch (err) {
        console.error("Failed to fetch user data for enquiry", err);
      }
    };

    fetchUserData();
  }, []);

  const resetEnquiryModal = () => {
    setShowEnquiryModal(false);
    setSelectedEnquiryProduct(null);
    setEnquirySuccess(false);
    setEnquiryLoading(false);
    setEnquiryForm((prev) => ({
      name: prev.name,
      phone: prev.phone,
      company: prev.company,
      message: '',
      qualityAndShade: '',
    }));
  };

  const openEnquiryModal = (product) => {
    setSelectedEnquiryProduct(product);
    setEnquirySuccess(false);
    setShowEnquiryModal(true);
  };

  const validateEnquiryForm = () => {
    if (!enquiryForm.name.trim() || !enquiryForm.phone.trim()) {
      alert('Please fill name and phone number');
      return false;
    }
    return true;
  };

  const handleEnquiryWhatsApp = () => {
    if (!validateEnquiryForm()) return;
    const formattedMessage = buildEnquiryMessage(selectedEnquiryProduct, enquiryForm);
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(formattedMessage)}`, '_blank');
  };

  const handleEnquirySubmit = async () => {
    if (!validateEnquiryForm()) return;

    try {
      setEnquiryLoading(true);
      const formattedMessage = buildEnquiryMessage(selectedEnquiryProduct, enquiryForm);
      const storedEmail = localStorage.getItem('userEmail');

      await api.post('/users/enquiry', {
        name: enquiryForm.name.trim(),
        phone: enquiryForm.phone.trim(),
        email: storedEmail || createFallbackEnquiryEmail(enquiryForm.phone),
        company: enquiryForm.company.trim() || null,
        subject: `Shop Enquiry - ${selectedEnquiryProduct?.name || 'Product'}`,
        message: formattedMessage,
      });

      setEnquirySuccess(true);
      setTimeout(() => {
        resetEnquiryModal();
      }, 1600);
    } catch (err) {
      console.error('Failed to send enquiry', err);
      alert('Failed to send enquiry. Please try again.');
    } finally {
      setEnquiryLoading(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-slate-950' : 'bg-white'}`}>
      <div className={`relative isolate overflow-hidden ${darkMode ? 'bg-slate-900' : 'bg-[#f5f7fa]'}`}>
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-blue-900/[0.06] blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-12 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <p className={`mb-4 text-xs font-semibold uppercase tracking-[0.2em] ${darkMode ? 'text-amber-300' : 'text-[#9b7133]'}`}>Uniform solutions / made to order</p>
            <h2 className={`max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl ${darkMode ? 'text-white' : 'text-slate-950'}`}>
              Ready-made uniforms<span className="text-[#9b7133]">.</span>
            </h2>
            <p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8 ${darkMode ? 'text-white/70' : 'text-slate-600'}`}>
              Explore uniform options for schools, institutions, businesses and service teams. Share your requirements with us and our team can help you discuss product details, quantities and customisation.
            </p>
            <div className={`mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium sm:text-sm ${darkMode ? 'text-white/65' : 'text-slate-600'}`}>
              <span className="inline-flex items-center gap-2"><GraduationCap size={16} className="text-[#9b7133]" /> Education</span>
              <span className="inline-flex items-center gap-2"><BriefcaseBusiness size={15} className="text-[#9b7133]" /> Workwear</span>
              <span className="inline-flex items-center gap-2"><HeartPulse size={15} className="text-[#9b7133]" /> Healthcare</span>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#uniform-list"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1d3557] px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#9b7133]"
              >
                Browse uniforms <ArrowDown size={16} />
              </a>
              <a
                href="/#contact"
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 text-sm font-semibold transition-colors duration-300 ${darkMode ? 'border-white/20 text-white hover:bg-white/5' : 'border-slate-300 text-slate-800 hover:border-[#9b7133] hover:text-[#805b22]'}`}
              >
                Talk to our team <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className={`relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-2xl ${darkMode ? 'shadow-black/30' : 'shadow-slate-900/15'}`}>
              <img
                src="/images/groupschool-uniform.jpg"
                alt="Students wearing coordinated school uniforms"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/5 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 text-white sm:inset-x-7 sm:bottom-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300">For teams and institutions</p>
                <p className="mt-2 max-w-sm text-xl font-semibold leading-snug sm:text-2xl">A considered uniform choice starts with the right conversation.</p>
              </div>
              <span className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-slate-950/25 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md">
                <Factory size={13} className="text-amber-300" /> Since 1995
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <div id="uniform-list" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${darkMode ? 'text-amber-300' : 'text-[#9b7133]'}`}>Uniform programme</p>
            <h2 className={`mt-2 text-2xl font-semibold tracking-tight sm:text-3xl ${darkMode ? 'text-white' : 'text-slate-950'}`}>Explore the collection</h2>
            <p className={`mt-2 max-w-2xl text-sm leading-6 ${darkMode ? 'text-white/55' : 'text-slate-600'}`}>Review the listed options, then enquire about availability, quantities and any specific requirements.</p>
          </div>
          <div className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium ${darkMode ? 'border-white/10 bg-white/5 text-white/70' : 'border-slate-200 bg-slate-50 text-slate-600'}`}>
            Orders are handled by enquiry
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {loading ? (
        <div className="col-span-full grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading uniform collection">
          {[0, 1, 2].map((item) => (
            <div key={item} className={`animate-pulse overflow-hidden rounded-3xl border ${darkMode ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'}`}>
              <div className={`aspect-[4/3] ${darkMode ? 'bg-white/5' : 'bg-slate-100'}`} />
              <div className="space-y-3 p-6">
                <div className={`h-3 w-1/3 rounded ${darkMode ? 'bg-white/10' : 'bg-slate-100'}`} />
                <div className={`h-5 w-2/3 rounded ${darkMode ? 'bg-white/10' : 'bg-slate-100'}`} />
                <div className={`h-3 w-full rounded ${darkMode ? 'bg-white/10' : 'bg-slate-100'}`} />
                <span className="sr-only">Loading products...</span>
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className={`col-span-full rounded-3xl border px-6 py-12 text-center ${darkMode ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-slate-50'}`}>
          <p className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>The collection is temporarily unavailable.</p>
          <p className={`mx-auto mt-2 max-w-lg text-sm leading-6 ${darkMode ? 'text-white/60' : 'text-slate-600'}`}>{error}</p>
          <button
            type="button"
            onClick={fetchProducts}
            className="mt-5 rounded-full bg-[#1d3557] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9b7133]"
          >
            Try again
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className={`col-span-full rounded-3xl border px-6 py-12 text-center ${darkMode ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-slate-50'}`}>
          <p className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>No items are currently listed.</p>
          <p className={`mx-auto mt-2 max-w-lg text-sm leading-6 ${darkMode ? 'text-white/60' : 'text-slate-600'}`}>Contact our team to discuss your uniform requirements.</p>
          <a href="/#contact" className="mt-5 inline-flex rounded-full bg-[#1d3557] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9b7133]">
            Contact us
          </a>
        </div>
      ) : (
        products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: "easeOut" }}
              whileHover={{ y: -5 }}
              className={`group overflow-hidden rounded-3xl border transition-shadow duration-300 hover:shadow-xl ${darkMode
                ? 'bg-slate-900 border-white/10 hover:shadow-black/30'
                : 'bg-white border-slate-200 hover:shadow-slate-900/10'
                }`}
            >
              <div className={`relative aspect-[4/3] overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <img
                  src={product.image || getProductFallbackImage(product)}
                  alt={product.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-800">
                  {product.quality}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="mb-5">
                  <div className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-500">
                    <Package size={15} className="text-blue-700" />
                    {product.minOrder ? `Minimum enquiry: ${product.minOrder} units` : 'Bulk quantities discussed by enquiry'}
                  </div>
                  <h2 className={`text-xl font-semibold tracking-tight ${darkMode ? 'text-white' : 'text-slate-950'}`}>
                    {product.name}
                  </h2>
                  <p className={`mt-2 text-sm leading-6 ${darkMode ? 'text-white/60' : 'text-slate-600'}`}>
                    {product.description || product.desc || 'Contact our team to discuss product availability and your uniform requirements.'}
                  </p>
                  {product.price ? (
                    <p className={`mt-4 text-sm ${darkMode ? 'text-white/55' : 'text-slate-500'}`}>
                      Reference price <span className={`ml-1 font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>₹{product.price.toLocaleString()}</span> / unit
                    </p>
                  ) : (
                    <p className={`mt-4 text-sm ${darkMode ? 'text-white/55' : 'text-slate-500'}`}>Ask our team for current pricing.</p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => openEnquiryModal(product)}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#1d3557] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#9b7133] sm:text-sm"
                    >
                      <MessageCircle size={16} />
                      Enquire Now
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedDetailProduct(product)}
                      className={`min-h-11 rounded-xl border px-3 text-xs font-semibold transition-colors sm:text-sm ${darkMode
                        ? 'border-white/15 text-white hover:bg-white/5'
                        : 'border-slate-300 text-slate-800 hover:bg-slate-50'
                        }`}
                    >
                      View Details
                    </motion.button>
                  </div>
                </div>
            </motion.div>
        ))
      )}
        </div>
      </div>

      <AnimatePresence>
        {showEnquiryModal && selectedEnquiryProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1400] overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-sm"
            onClick={resetEnquiryModal}
          >
            <div className="min-h-full flex items-start justify-center px-4 py-24 sm:py-28">
              <motion.div
                initial={{ scale: 0.94, y: 24 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.94, y: 24 }}
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-w-2xl overflow-hidden rounded-3xl border shadow-2xl max-h-[calc(100vh-2rem)] flex flex-col ${darkMode ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'}`}
              >
                <div className={`sticky top-0 z-10 flex items-center justify-between px-6 py-5 border-b ${darkMode ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'}`}>
                  <div>
                    <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-slate-950'}`}>Enquire Now</h3>
                    <p className={`text-sm mt-1 ${darkMode ? 'text-white/55' : 'text-slate-600'}`}>{selectedEnquiryProduct.name}</p>
                  </div>
                  <button
                    onClick={resetEnquiryModal}
                    className={`p-2 rounded-full transition-colors ${darkMode ? 'hover:bg-white/10 text-white/70' : 'hover:bg-slate-100 text-slate-600'}`}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 space-y-5 overflow-y-auto">
                  {enquirySuccess ? (
                    <div className="py-10 text-center">
                      <CheckCircle className="w-14 h-14 mx-auto mb-4 text-green-500" />
                      <h4 className={`text-2xl font-semibold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Enquiry Sent</h4>
                      <p className={darkMode ? 'text-white/60' : 'text-slate-600'}>
                        The enquiry has been submitted for the admin dashboard.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-white/80' : 'text-slate-700'}`}>Name *</label>
                          <input
                            value={enquiryForm.name}
                            onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                            className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#1d3557]/15 ${darkMode ? 'bg-slate-950 border-white/10 text-white focus:border-amber-300' : 'bg-white border-slate-300 text-slate-900 focus:border-[#1d3557]'}`}
                            placeholder="Enter name"
                          />
                        </div>
                        <div>
                          <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-white/80' : 'text-slate-700'}`}>Phone No *</label>
                          <input
                            value={enquiryForm.phone}
                            onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                            className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#1d3557]/15 ${darkMode ? 'bg-slate-950 border-white/10 text-white focus:border-amber-300' : 'bg-white border-slate-300 text-slate-900 focus:border-[#1d3557]'}`}
                            placeholder="Enter phone number"
                          />
                        </div>
                      </div>

                      <div>
                        <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-white/80' : 'text-slate-700'}`}>Message / Enquiry</label>
                        <textarea
                          rows={4}
                          value={enquiryForm.message}
                          onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                          className={`w-full resize-none rounded-xl border px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#1d3557]/15 ${darkMode ? 'bg-slate-950 border-white/10 text-white focus:border-amber-300' : 'bg-white border-slate-300 text-slate-900 focus:border-[#1d3557]'}`}
                          placeholder="Write your enquiry"
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-white/80' : 'text-slate-700'}`}>Company Name</label>
                          <input
                            value={enquiryForm.company}
                            onChange={(e) => setEnquiryForm({ ...enquiryForm, company: e.target.value })}
                            className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#1d3557]/15 ${darkMode ? 'bg-slate-950 border-white/10 text-white focus:border-amber-300' : 'bg-white border-slate-300 text-slate-900 focus:border-[#1d3557]'}`}
                            placeholder="Optional"
                          />
                        </div>
                        <div>
                          <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-white/80' : 'text-slate-700'}`}>Quality and Shade</label>
                          <input
                            value={enquiryForm.qualityAndShade}
                            onChange={(e) => setEnquiryForm({ ...enquiryForm, qualityAndShade: e.target.value })}
                            className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#1d3557]/15 ${darkMode ? 'bg-slate-950 border-white/10 text-white focus:border-amber-300' : 'bg-white border-slate-300 text-slate-900 focus:border-[#1d3557]'}`}
                            placeholder="Optional"
                          />
                        </div>
                      </div>

                      <div className={`rounded-2xl p-4 ${darkMode ? 'bg-white/5 border border-white/10' : 'bg-gray-50 border border-gray-200'}`}>
                        <p className={`text-xs font-semibold uppercase tracking-widest mb-2 ${darkMode ? 'text-amber-300' : 'text-[#9b7133]'}`}>Message Format</p>
                        <pre className={`whitespace-pre-wrap text-sm leading-6 font-sans ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
{buildEnquiryMessage(selectedEnquiryProduct, enquiryForm)}
                        </pre>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pb-1">
                        <button
                          onClick={handleEnquiryWhatsApp}
                          className="flex-1 py-4 rounded-2xl font-black text-sm uppercase tracking-widest bg-[#25D366] text-white hover:bg-[#20bd5a] transition"
                        >
                          Connect via WhatsApp
                        </button>
                        <button
                          onClick={handleEnquirySubmit}
                          disabled={enquiryLoading}
                          className="flex-1 rounded-xl bg-[#1d3557] py-4 text-sm font-semibold text-white transition-colors hover:bg-[#9b7133] disabled:opacity-60"
                        >
                          {enquiryLoading ? 'Sending...' : 'Send Enquiry'}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedDetailProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1350] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedDetailProduct(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="shop-product-detail-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
              className={`w-full max-w-2xl overflow-hidden rounded-3xl border shadow-2xl ${darkMode ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'}`}
            >
              <div className="relative h-56 sm:h-72">
                <img
                  src={selectedDetailProduct.image || getProductFallbackImage(selectedDetailProduct)}
                  alt={selectedDetailProduct.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                <button
                  type="button"
                  aria-label="Close product details"
                  onClick={() => setSelectedDetailProduct(null)}
                  className="absolute right-4 top-4 rounded-full bg-slate-950/55 p-2 text-white transition-colors hover:bg-slate-950/80"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">{selectedDetailProduct.quality}</p>
                  <h2 id="shop-product-detail-title" className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                    {selectedDetailProduct.name}
                  </h2>
                </div>
              </div>

              <div className="p-5 sm:p-7">
                <p className={`text-sm leading-6 ${darkMode ? 'text-white/65' : 'text-slate-600'}`}>
                  For product specifications, available sizes and customisation options, send us an enquiry and our team will help you with the details.
                </p>
                <div className={`mt-6 grid grid-cols-2 gap-3 border-y py-4 ${darkMode ? 'border-white/10' : 'border-slate-200'}`}>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-[#9b7133]">Minimum order</p>
                    <p className={`mt-1 font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {selectedDetailProduct.minOrder ? `${selectedDetailProduct.minOrder} units` : 'Discuss quantity'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-[#9b7133]">Pricing</p>
                    <p className={`mt-1 font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {selectedDetailProduct.price ? `₹${selectedDetailProduct.price.toLocaleString()} / unit` : 'Ask for current pricing'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const product = selectedDetailProduct;
                    setSelectedDetailProduct(null);
                    openEnquiryModal(product);
                  }}
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1d3557] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#9b7133]"
                >
                  <MessageCircle size={17} /> Enquire about this item
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="my-16 px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className={`relative mx-auto max-w-5xl overflow-hidden rounded-3xl p-7 text-center sm:p-10 lg:p-12 ${darkMode
            ? 'bg-slate-900 border border-white/10'
            : 'bg-[#1d3557]'
            } shadow-2xl`}
        >
          <div className="relative z-10">
            <h2 className="mb-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Need Bulk Orders or Customization?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
              We offer special pricing for bulk orders and custom manufacturing solutions tailored to your business needs.
            </p>
            <div className="flex justify-center">
              <WhatsAppButton
                label="Connect via WhatsApp"
                message="Hi, I am interested in placing a bulk order."
                darkMode={true}
                className="!rounded-full !bg-[#9b7133] !px-7 !py-3 !text-sm !font-semibold !text-white shadow-lg hover:!bg-[#805b22]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
