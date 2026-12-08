import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowRight, X, Layers, FileText, Download, Loader, Send, CheckCircle } from 'lucide-react';
import WhatsAppButton from '../components/WhatsAppButton';
import api from '../api/axiosClient';
import axios from 'axios';
import { formatFabricDescription, normalizeFabricUsage } from '../utils/fabricFormatting';

const FABRIC_FALLBACK_IMAGES = [
  '/images/school-uniform.jpg',
  '/images/groupschool-uniform.jpg',
  '/images/corporate-uniform.jpg',
  '/images/corporateuniforms.jpg',
  '/images/hospitalityuniforms.jpg',
  '/images/industrialuniforms.jpg',
  '/images/medicaluniforms.jpg',
  '/images/premiumuniforms.jpg',
  '/images/fabrics-textile.webp',
  '/images/fashion-textile.jpg',
  '/images/machine-textile.jpg',
  '/images/fabric_logo_generic.png',
];

const getProductFallbackImage = (product = {}) => {
  const haystack = `${product.title || ''} ${product.name || ''} ${product.category || ''} ${product.usage || ''}`.toLowerCase();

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

// Sample Request Modal Component
const SampleRequestModal = ({ isOpen, onClose, product, darkMode }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: `I would like to request a sample for ${product?.title} (${product?.quality_code || product?.quality}).`
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/users/enquiry', {
        ...formData,
        subject: "Sample Request"
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        setFormData({ name: '', email: '', phone: '', company: '', message: '' });
      }, 3000);
    } catch (err) {
      console.error('Failed to submit sample request:', err);
      alert('Failed to submit request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1500] flex items-center justify-center p-3 sm:p-6 backdrop-blur-xl bg-slate-950/80"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-lg rounded-[1.75rem] sm:rounded-3xl p-5 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-slate-900 border border-white/10' : 'bg-white'}`}
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-white">
          <X size={24} />
        </button>

        {success ? (
          <div className="text-center py-12">
            <CheckCircle size={64} className="text-green-500 mx-auto mb-6" />
            <h3 className="text-2xl font-black mb-2">Request Submitted!</h3>
            <p className="text-slate-400">Our team will contact you shortly regarding the samples.</p>
          </div>
        ) : (
          <>
            <h3 className="text-2xl sm:text-3xl font-black mb-2 flex items-center gap-3">
              <Layers className="text-blue-500" />
              Request Samples
            </h3>
            <p className="text-slate-400 mb-8">Professional textile samples for your assessment.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                required
                type="text"
                placeholder="Full Name"
                className={`w-full p-4 rounded-xl border ${darkMode ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white' : 'bg-slate-100 border-slate-200 focus:border-blue-600'}`}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  type="email"
                  placeholder="Email"
                  className={`w-full p-4 rounded-xl border ${darkMode ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white' : 'bg-slate-100 border-slate-200 focus:border-blue-600'}`}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone"
                  className={`w-full p-4 rounded-xl border ${darkMode ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white' : 'bg-slate-100 border-slate-200 focus:border-blue-600'}`}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <input
                type="text"
                placeholder="Company Name"
                className={`w-full p-4 rounded-xl border ${darkMode ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white' : 'bg-slate-100 border-slate-200 focus:border-blue-600'}`}
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              />
              <textarea
                required
                rows={4}
                placeholder="Details of your request..."
                className={`w-full p-4 rounded-xl border ${darkMode ? 'bg-white/5 border-white/10 focus:border-blue-500 text-white' : 'bg-slate-100 border-slate-200 focus:border-blue-600'}`}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase tracking-widest hover:bg-blue-700 transition flex items-center justify-center gap-2"
              >
                {submitting ? <Loader className="animate-spin" /> : <Send size={20} />}
                {submitting ? 'Submitting...' : 'Submit Request'}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
};

export default function Products({ mode = 'light' }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFabric, setSelectedFabric] = useState(null);
  const [sampleModalProduct, setSampleModalProduct] = useState(null);
  const darkMode = mode === 'dark';

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/readymade-products/cat/all');

      const mappedProducts = response.data.map(product => {
        const descriptionUsage = product.desc?.match(/\bdesigned\s+for\b(.+)$/i)?.[1];
        const usageSource = [product.usage_area, product.usage, descriptionUsage]
          .find(value => value && !/^various applications\.?$/i.test(String(value).trim()));
        const safeUsage = normalizeFabricUsage(usageSource);
        const cleanedDesc = formatFabricDescription(
          product.desc,
          usageSource,
          product.title || product.name,
        );

        // Handle PDF path - use bimmills_catalogue folder (the actual folder name)
        let pdfPath = null;
        if (product.file) {
          if (product.file.startsWith('http')) {
            pdfPath = product.file;
          } else {
            // Normalize path: handle both bimmills_catalogue and bimillscatalogue
            // The actual folder is bimmills_catalogue, so normalize to that
            let normalizedPath = product.file.replace(/bimillscatalogue/g, 'bimmills_catalogue');

            // Remove leading slash if present (we'll add it back)
            normalizedPath = normalizedPath.replace(/^\/+/, '');

            // If path already contains bimmills_catalogue, use it as is
            if (normalizedPath.includes('bimmills_catalogue')) {
              pdfPath = `/${normalizedPath}`;
            } else {
              // Extract just the filename if full path is provided
              const filename = normalizedPath.split('/').pop();
              pdfPath = `/bimmills_catalogue/${filename}`;
            }

            console.log('PDF path normalized:', { original: product.file, normalized: pdfPath });
          }
        } else {
          console.log('No PDF file for product:', product.title || product.name);
        }

        return {
          id: product.id,
          title: product.title || product.name,
          desc: cleanedDesc,
          category: product.category || 'General',
          quality_code: product.quality_code || null,
          quality: product.category || 'Professional Grade',
          gsm: product.gsm || 'Not specified',
          width: product.width || 'Not specified',
          composition: product.fabric_type || 'Not specified',
          safety: product.features || 'Not specified',
          usage: safeUsage,
          image: product.image || getProductFallbackImage(product),
          pdf: pdfPath
        };
      });

      // Sort by ID descending to show newest first
      const sortedProducts = mappedProducts.sort((a, b) => b.id - a.id);

      setProducts(sortedProducts);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch products:', err);
      setError('Unable to load products. Please try again later.');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async (product) => {
    if (!product || !product.id) {
      alert('Product data missing');
      return;
    }

    console.log('Opening PDF via Robust Backend Proxy for product:', product.id);

    try {
      // Use the new backend proxy endpoint
      const proxyUrl = `/api/readymade-products/pdf/${product.id}?v=${new Date().getTime()}`;

      // Fetch as blob
      const response = await api.get(proxyUrl, {
        responseType: 'blob'
      });

      // Create local Object URL
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const blobUrl = window.URL.createObjectURL(blob);

      // Open in new tab
      const newTab = window.open(blobUrl, '_blank');

      // Fallback if popup blocked
      if (!newTab) {
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `${product.title.replace(/\s+/g, '_')}_datasheet.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      // Cleanup
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 15000);
    } catch (err) {
      console.error('Error loading PDF via Proxy:', err);
      alert('Could not open PDF. The file might be missing or the server is busy.');
    }
  };

  return (
    <div className={`min-h-screen w-full ${darkMode ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'}`}>
      <div className={`relative isolate overflow-hidden ${darkMode ? 'bg-slate-900' : 'bg-[#f5f7fa]'}`}>
        <div className="pointer-events-none absolute -left-24 -top-32 h-96 w-96 rounded-full bg-blue-900/[0.06] blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-12 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <p className={`mb-4 text-xs font-semibold uppercase tracking-[0.2em] ${darkMode ? 'text-amber-300' : 'text-[#9b7133]'}`}>Fabric collection / specifications that matter</p>
            <h2 className={`max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl ${darkMode ? 'text-white' : 'text-slate-950'}`}>
              Fabrics for every purpose<span className="text-[#9b7133]">.</span>
            </h2>
            <p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8 ${darkMode ? 'text-white/70' : 'text-slate-600'}`}>
              Explore fabric options for school, college and postgraduate uniforms, corporate and government organisations, and healthcare teams. Review the available specifications, then talk with us about the right fit for your requirement.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Schools & colleges', 'Corporate & government', 'Healthcare'].map((label) => (
                <span key={label} className={`rounded-full border px-3 py-1.5 text-xs font-medium ${darkMode ? 'border-white/10 bg-white/5 text-white/70' : 'border-slate-200 bg-white/75 text-slate-700'}`}>{label}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#fabric-catalogue"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1d3557] px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#9b7133]"
              >
                Browse fabrics <ArrowDown size={16} />
              </a>
              <a
                href="/#contact"
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 text-sm font-semibold transition-colors duration-300 ${darkMode ? 'border-white/20 text-white hover:bg-white/5' : 'border-slate-300 text-slate-800 hover:border-[#9b7133] hover:text-[#805b22]'}`}
              >
                Enquire about fabrics <ArrowRight size={16} />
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
                src="/images/fabrics-textile.webp"
                alt="Textile fabric detail from the BIM Mills collection"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/5 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 text-white sm:inset-x-7 sm:bottom-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300">Find a fabric by its use</p>
                <p className="mt-2 max-w-sm text-xl font-semibold leading-snug sm:text-2xl">Compare the available details before you enquire.</p>
              </div>
              <span className="absolute right-5 top-5 rounded-full border border-white/25 bg-slate-950/25 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md">
                Fabric collection
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <section id="fabric-catalogue" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mb-7 max-w-2xl">
          <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${darkMode ? 'text-amber-300' : 'text-[#9b7133]'}`}>Browse the catalogue</p>
          <h3 className={`mt-2 text-2xl font-semibold tracking-tight sm:text-3xl ${darkMode ? 'text-white' : 'text-slate-950'}`}>Explore available fabrics</h3>
          <p className={`mt-2 text-sm leading-6 ${darkMode ? 'text-white/55' : 'text-slate-600'}`}>Open a fabric to review its listed details, or request a sample or datasheet where available.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            <div className="col-span-full grid gap-5 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Loading fabric catalogue">
              {[0, 1, 2].map((item) => (
                <div key={item} className={`animate-pulse overflow-hidden rounded-3xl border ${darkMode ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-white'}`}>
                  <div className={`aspect-[4/3] ${darkMode ? 'bg-white/5' : 'bg-slate-100'}`} />
                  <div className="space-y-3 p-6">
                    <div className={`h-3 w-1/3 rounded ${darkMode ? 'bg-white/10' : 'bg-slate-100'}`} />
                    <div className={`h-5 w-2/3 rounded ${darkMode ? 'bg-white/10' : 'bg-slate-100'}`} />
                    <div className={`h-3 w-full rounded ${darkMode ? 'bg-white/10' : 'bg-slate-100'}`} />
                    <span className="sr-only">Loading fabrics...</span>
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className={`col-span-full rounded-3xl border px-6 py-12 text-center ${darkMode ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-slate-50'}`}>
              <p className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{error}</p>
              <button onClick={fetchProducts} className="mt-5 rounded-full bg-[#1d3557] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9b7133]">Try again</button>
            </div>
          ) : products.length === 0 ? (
            <div className={`col-span-full rounded-3xl border px-6 py-12 text-center ${darkMode ? 'border-white/10 bg-slate-900' : 'border-slate-200 bg-slate-50'}`}>
              <p className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>No fabrics are listed at the moment.</p>
              <p className={`mx-auto mt-2 max-w-lg text-sm leading-6 ${darkMode ? 'text-white/60' : 'text-slate-600'}`}>Contact our team to discuss your fabric requirement and current availability.</p>
              <a href="/#contact" className="mt-5 inline-flex rounded-full bg-[#1d3557] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9b7133]">Talk to our team</a>
            </div>
          ) : products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: "easeOut" }}
              whileHover={{ y: -5 }}
              className={`group flex h-full flex-col overflow-hidden rounded-3xl border transition-shadow duration-300 hover:shadow-xl ${darkMode ? 'bg-slate-900/70 border-white/10 hover:shadow-black/30' : 'bg-white border-slate-200 hover:shadow-slate-900/10'}`}
            >
              <div className={`relative aspect-[4/3] overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <img
                  src={product.image || getProductFallbackImage(product)}
                  alt={product.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-800">
                  {product.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  {product.quality_code && (
                    <span className={`rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-widest ${darkMode ? 'bg-white/5 text-white/55' : 'bg-slate-100 text-slate-500'}`}>
                      Code: {product.quality_code}
                    </span>
                  )}
                </div>

                <h2 className={`text-xl font-semibold tracking-tight ${darkMode ? 'text-white' : 'text-slate-950'}`}>{product.title}</h2>
                <p className={`mt-2 text-sm leading-6 ${darkMode ? 'text-white/65' : 'text-slate-600'}`}>
                  {product.desc}
                </p>

                <div className={`mt-5 grid grid-cols-2 gap-3 border-y py-4 ${darkMode ? 'border-white/10' : 'border-slate-200'}`}>
                  {[
                    ['GSM', product.gsm],
                    ['Width', product.width],
                    ['Blend', product.composition],
                    ['Use', product.usage || 'Not specified'],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-blue-700">{label}</p>
                      <p className={`mt-1 truncate text-sm font-medium ${darkMode ? 'text-white/85' : 'text-slate-800'}`}>{value || 'N/A'}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-auto flex gap-2 pt-5">
                  <button
                    onClick={() => setSelectedFabric(product)}
                    className={`flex-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-xs font-semibold transition-colors sm:text-sm ${darkMode ? 'bg-white/10 text-white hover:bg-white/15' : 'bg-[#1d3557] text-white hover:bg-[#9b7133]'}`}
                  >
                    <Layers size={16} /> View details
                  </button>
                  <button
                    onClick={() => handleDownloadPDF(product)}
                    className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors sm:text-sm ${darkMode ? 'border-white/15 text-white/85 hover:bg-white/5' : 'border-slate-300 text-slate-700 hover:bg-slate-50'}`}
                  >
                    <FileText size={16} /> PDF
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Fabric Genuineness Section */}
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 pb-16 sm:pb-20 mt-16 sm:mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`rounded-[2rem] sm:rounded-3xl p-6 sm:p-10 lg:p-12 ${darkMode ? 'bg-slate-900/50 border border-white/10' : 'bg-slate-100 border border-slate-200'}`}
        >
          <div className="flex items-start sm:items-center gap-3 mb-6">
            <Layers className="text-blue-600" size={30} />
            <h2 className={`text-2xl sm:text-4xl font-semibold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Make an informed fabric enquiry
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className={`text-lg font-semibold mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Review the available details
              </h3>
              <p className={`text-sm leading-7 ${darkMode ? 'text-white/65' : 'text-slate-700'}`}>
                Each listing shows the product information available to us, such as GSM, width, composition, quality code and intended use. Open the details panel to see the full listing.
              </p>
            </div>
            <div>
              <h3 className={`text-lg font-semibold mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Discuss your application
              </h3>
              <p className={`text-sm leading-7 ${darkMode ? 'text-white/65' : 'text-slate-700'}`}>
                Share the setting, quantity and fabric you are considering. Our team can help you review the available options and request a sample where offered.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tech Specs Modal */}
      <AnimatePresence>
      {selectedFabric && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[1400] flex items-center justify-center p-3 sm:p-6 backdrop-blur-2xl bg-slate-950/80" onClick={() => setSelectedFabric(null)}>
            <motion.div initial={{ scale: 0.9, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 50 }} onClick={(e) => e.stopPropagation()} className={`relative w-full max-w-4xl rounded-[1.75rem] sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-2xl max-h-[90vh] overflow-y-auto ${darkMode ? 'bg-slate-900 border border-white/10' : 'bg-white'}`}>
              <button
                type="button"
                aria-label="Close fabric details"
                onClick={() => setSelectedFabric(null)}
                className={`absolute right-4 top-4 rounded-full p-3 transition-colors sm:right-6 sm:top-6 ${darkMode ? 'bg-white/5 text-white hover:bg-white/10' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <Layers className="text-blue-500" />
                <span className="px-4 py-1.5 bg-blue-600/20 border border-blue-500/20 text-blue-500 rounded-full text-xs font-black uppercase tracking-widest">{selectedFabric.category}</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black mb-6 tracking-tight">{selectedFabric.title}<span className="text-blue-600">.</span></h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
                {[
                  { label: 'Fabric Weight (GSM)', value: selectedFabric.gsm },
                  { label: 'Material Composition', value: selectedFabric.composition },
                  { label: 'Fabric Width', value: selectedFabric.width },
                  { label: 'Quality Code', value: selectedFabric.quality_code || 'N/A' },
                  { label: 'Features', value: selectedFabric.safety }
                ].map((spec, i) => (
                  <div key={i} className={`p-6 rounded-2xl ${darkMode ? 'bg-white/5 border border-white/10' : 'bg-slate-100 border border-slate-200'}`}>
                    <p className="text-xs font-black uppercase tracking-widest text-blue-500 mb-2">{spec.label}</p>
                    <p className="text-lg font-bold">{spec.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                <button
                  onClick={() => handleDownloadPDF(selectedFabric)}
                  className="flex flex-1 items-center justify-center gap-3 rounded-2xl bg-[#1d3557] px-6 py-4 text-xs font-semibold tracking-widest text-white shadow-lg transition-colors hover:bg-[#9b7133] sm:px-10 sm:py-6 sm:text-sm"
                >
                  <Download size={18} /> DOWNLOAD DATASHEET
                </button>
                <button
                  onClick={() => setSampleModalProduct(selectedFabric)}
                  className={`flex-1 rounded-2xl px-6 py-4 text-xs font-semibold tracking-widest transition-colors sm:px-10 sm:py-6 sm:text-sm ${darkMode ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-[#9b7133] text-white hover:bg-[#805b22]'}`}
                >
                  REQUEST SAMPLES
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <SampleRequestModal
        isOpen={!!sampleModalProduct}
        onClose={() => setSampleModalProduct(null)}
        product={sampleModalProduct}
        darkMode={darkMode}
      />

      <div className="flex justify-center pb-12 sm:pb-20">
        <WhatsAppButton
          label="Connect via WhatsApp"
          message="Hello, I would like to discuss bulk fabric procurement and partnership opportunities."
          className="!rounded-full !bg-[#9b7133] !px-6 !py-4 !text-sm !font-semibold !text-white sm:!px-12 sm:!py-5 sm:!text-base hover:!bg-[#805b22]"
        />
      </div>
    </div>
  );
}
