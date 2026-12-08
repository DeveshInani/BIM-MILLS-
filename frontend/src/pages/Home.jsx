import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  BriefcaseBusiness,
  Factory,
  GraduationCap,
  HeartPulse,
  Phone,
  Quote,
  Sparkles,
} from 'lucide-react';
import Frames3DBackground from '../components/Frames3DBackground.jsx';

const categoryCards = [
  {
    title: 'Education & institutions',
    coverage: 'Schools / colleges / postgraduate institutions',
    description: 'Uniform options for learning communities, designed around everyday campus needs and a consistent institutional look.',
    image: '/images/schooluniforms.jpg',
    icon: GraduationCap,
  },
  {
    title: 'Corporate & workwear',
    coverage: 'Corporate / government / industrial teams',
    description: 'Explore coordinated fabric and uniform requirements for professional teams, workplaces and organisations.',
    image: '/images/corporateuniforms.jpg',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Healthcare & hospitality',
    coverage: 'Healthcare / hospitality / service teams',
    description: 'Practical uniform options for teams working in care, hospitality and other people-facing settings.',
    image: '/images/hospitalityuniforms.jpg',
    icon: HeartPulse,
  },
];

const productCategories = [
  { title: 'School uniforms', image: '/images/school-uniform.jpg', target: '/#shop' },
  { title: 'Corporate uniforms', image: '/images/corporate-uniform.jpg', target: '/#shop' },
  { title: 'Healthcare uniforms', image: '/images/medicaluniforms.jpg', target: '/#shop' },
  { title: 'Industrial workwear', image: '/images/industrialuniforms.jpg', target: '/#shop' },
  { title: 'Hospitality uniforms', image: '/images/hospitalityuniforms.jpg', target: '/#shop' },
  { title: 'Fabric collection', image: '/images/fabrics-textile.webp', target: '/#fabrics' },
];

const values = [
  {
    number: '01',
    title: 'Made for everyday use',
    text: 'Thoughtful material choices balance comfort, durability and a polished finish.',
  },
  {
    number: '02',
    title: 'Built around your needs',
    text: 'A practical range of fabric and uniform options for teams and institutions.',
  },
  {
    number: '03',
    title: 'Quality at every step',
    text: 'Careful attention to detail, from selecting the material to the finished product.',
  },
];

const industries = [
  'Education',
  'Corporate',
  'Healthcare',
  'Manufacturing',
  'Hospitality',
  'Institutions',
];

const testimonials = [
  {
    quote: 'Outstanding quality and timely delivery. BIM Mills has been our trusted partner for corporate uniforms.',
    name: 'Rajesh Kumar',
    organisation: 'ABC Industries',
  },
  {
    quote: "The best uniform manufacturer we've worked with. Professional service and competitive pricing.",
    name: 'Priya Sharma',
    organisation: 'Global School Network',
  },
  {
    quote: 'Excellent medical apparel quality. Their attention to detail and fabric quality is remarkable.',
    name: 'Dr. Amit Patel',
    organisation: 'City Hospital',
  },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const revealStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function SectionHeading({ eyebrow, title, description, dark = false }) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="mb-10 max-w-2xl"
    >
      <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.24em] ${dark ? 'text-amber-300' : 'text-blue-700'}`}>
        {eyebrow}
      </p>
      <h2 className={`text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${dark ? 'text-white' : 'text-slate-950'}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 max-w-xl text-base leading-7 sm:text-lg ${dark ? 'text-white/65' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}

export default function Home({ mode = 'light' }) {
  const darkMode = mode === 'dark';

  return (
    <div className={darkMode ? 'bg-slate-950 text-white' : 'bg-white text-slate-950'}>
      <section className="relative isolate flex h-[82svh] min-h-[580px] max-h-[780px] items-center justify-center overflow-hidden bg-slate-950 text-white">
        <Frames3DBackground />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/15" />
        <div className="absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-slate-950/65 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
              <Sparkles size={14} className="text-amber-300" />
              Textile craftsmanship since 1995
            </div>
            <h1 className="text-5xl font-semibold leading-[1.03] tracking-tight sm:text-6xl lg:text-8xl">
              Crafting Quality.
              <span className="mt-2 block font-light italic text-amber-200">Delivering Excellence.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              Premium, timeless and professional. Works across fabrics, garments and uniforms.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/#shop"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-amber-300 px-7 text-sm font-semibold text-slate-950 transition hover:bg-white"
              >
                Explore our collection <ArrowRight size={17} />
              </Link>
              <Link
                to="/#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/50 px-7 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Talk to our team
              </Link>
            </div>
          </motion.div>
        </div>

        <a
          href="/#about"
          className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-white/75 transition hover:text-white"
        >
          Discover BIM Mills <ArrowDown size={14} />
        </a>
      </section>

      <section id="about" className={`scroll-mt-24 px-5 py-16 sm:px-8 lg:px-12 ${darkMode ? 'bg-slate-900' : 'bg-slate-100'}`}>
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-[2rem] shadow-xl shadow-slate-950/10"
          >
            <img
              src="/images/aboutpage-softbackground.webp"
              alt=""
              loading="lazy"
              className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:h-[28rem]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/5" />
            <div className="absolute left-5 top-5 rounded-full border border-white/25 bg-slate-950/25 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
              Rooted in textiles
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white sm:bottom-7 sm:left-7 sm:right-7">
              <div>
                <span className="block text-3xl font-semibold tracking-tight sm:text-4xl">Since 1995</span>
                <span className="mt-2 block text-xs font-medium uppercase tracking-[0.16em] text-white/75">Ichalkaranji, Maharashtra</span>
              </div>
              <span className="hidden rounded-full border border-white/30 bg-white/10 p-3 backdrop-blur sm:inline-flex">
                <Factory size={19} />
              </span>
            </div>
          </motion.div>
          <div className="lg:pl-8">
            <SectionHeading
              eyebrow="A little about us"
              title={<>Textile experience, focused on <span className="text-blue-700">what teams need.</span></>}
              description="Since 1995, BIM Mills has brought fabric and uniform solutions together from Ichalkaranji, Maharashtra. We work with schools, institutions and organisations across India to help them explore practical options for their teams."
              dark={darkMode}
            />
            <motion.div
              variants={revealStagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              className="mb-8 grid grid-cols-2 gap-4 border-y border-slate-300/70 py-5 sm:grid-cols-3"
            >
              {[
                ['30+ years', 'of textile experience'],
                ['15+ states', 'served across India'],
                ['One partner', 'from fabric to uniform'],
              ].map(([value, caption]) => (
                <motion.div key={value} variants={reveal}>
                  <p className={`text-xl font-semibold tracking-tight sm:text-2xl ${darkMode ? 'text-white' : 'text-slate-950'}`}>{value}</p>
                  <p className={`mt-1 text-xs leading-5 ${darkMode ? 'text-white/55' : 'text-slate-500'}`}>{caption}</p>
                </motion.div>
              ))}
            </motion.div>
            <Link
              to="/#clients"
              className={`inline-flex items-center gap-2 text-sm font-semibold transition ${darkMode ? 'text-amber-300 hover:text-amber-200' : 'text-blue-800 hover:text-blue-600'}`}
            >
              Discover how we work <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className={`px-5 py-20 sm:px-8 sm:py-24 lg:px-12 ${darkMode ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our categories"
            title="Made for the work you do."
            description="From classrooms to care settings and workplaces, find a clear starting point for the uniforms and fabrics your team needs."
            dark={darkMode}
          />
          <motion.div
            variants={revealStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid gap-5 md:grid-cols-3"
          >
            {categoryCards.map((category, index) => (
              <motion.article
                key={category.title}
                variants={reveal}
                whileHover={{ y: -5 }}
                className={`group overflow-hidden rounded-[1.75rem] border shadow-sm transition-shadow duration-300 hover:shadow-xl ${darkMode ? 'border-white/10 bg-slate-900 hover:shadow-black/25' : 'border-slate-200 bg-white hover:shadow-slate-900/10'}`}
              >
                <div className="relative h-56 overflow-hidden sm:h-64">
                  <img
                    src={category.image}
                    alt={`${category.title} uniform solutions`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/5 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-slate-950/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">0{index + 1} / 03</span>
                  <div className="absolute bottom-5 left-5 flex items-center gap-2 text-white">
                    <category.icon size={17} className="text-amber-300" />
                    <span className="text-xs font-medium uppercase tracking-[0.14em]">Uniform solutions</span>
                  </div>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className={`text-xl font-semibold tracking-tight ${darkMode ? 'text-white' : 'text-slate-950'}`}>{category.title}</h3>
                  <p className={`mt-2 text-xs font-medium uppercase tracking-[0.08em] ${darkMode ? 'text-amber-300/80' : 'text-[#9b7133]'}`}>{category.coverage}</p>
                  <p className={`mt-4 min-h-[4.5rem] text-sm leading-6 ${darkMode ? 'text-white/65' : 'text-slate-600'}`}>{category.description}</p>
                  <Link
                    to="/#shop"
                    className={`mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold ${darkMode ? 'text-amber-300' : 'text-blue-800'}`}
                  >
                    Explore uniforms <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className={`px-5 py-20 sm:px-8 sm:py-24 lg:px-12 ${darkMode ? 'bg-slate-900' : 'bg-slate-100'}`}>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Browse our range"
              title="Pieces for every profession."
              description="From fabric essentials to ready-made uniforms, find a starting point for your next order."
              dark={darkMode}
            />
            <Link
              to="/#fabrics"
              className={`mb-10 inline-flex items-center gap-2 self-start text-sm font-semibold md:self-auto ${darkMode ? 'text-amber-300' : 'text-blue-800'}`}
            >
              View fabric catalogue <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {productCategories.map((product) => (
              <motion.a
                key={product.title}
                href={product.target}
                variants={reveal}
                whileHover={{ y: -4 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl text-left no-underline outline-none transition-shadow duration-300 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 sm:rounded-3xl"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 sm:p-6">
                  <span className="text-sm font-semibold leading-snug text-white sm:text-lg">{product.title}</span>
                  <ArrowRight size={18} className="shrink-0 text-amber-300 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section className={`px-5 py-20 sm:px-8 sm:py-24 lg:px-12 ${darkMode ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="The BIM Mills difference"
            title="Good work starts with good material."
            description="A thoughtful approach to sourcing and making helps every team feel confident in what they wear."
            dark={darkMode}
          />
          <div className={`divide-y ${darkMode ? 'divide-white/10' : 'divide-slate-200'}`}>
            {values.map((item, index) => (
              <motion.div
                key={item.number}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="grid gap-3 py-6 sm:grid-cols-[56px_1fr] sm:gap-5"
              >
                <span className={`pt-1 text-xs font-semibold tracking-[0.18em] ${darkMode ? 'text-amber-300' : 'text-blue-700'}`}>{item.number}</span>
                <div>
                  <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-950'}`}>{item.title}</h3>
                  <p className={`mt-2 text-sm leading-6 ${darkMode ? 'text-white/60' : 'text-slate-600'}`}>{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`px-5 py-20 sm:px-8 sm:py-24 lg:px-12 ${darkMode ? 'bg-slate-900' : 'bg-slate-100'}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Partner feedback"
            title="Good work speaks for itself."
            description="A few words from customers who trust BIM Mills with their uniform requirements."
            dark={darkMode}
          />
          <motion.div
            variants={revealStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 md:grid-cols-3"
          >
            {testimonials.map((testimonial, index) => (
              <motion.article
                key={testimonial.name}
                variants={reveal}
                whileHover={{ y: -4 }}
                className={`relative flex min-h-64 flex-col overflow-hidden rounded-[1.75rem] border p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:p-7 ${darkMode ? 'border-white/10 bg-slate-950/60 hover:shadow-black/25' : 'border-slate-200 bg-white hover:shadow-slate-900/10'}`}
              >
                <div className={`mb-5 flex h-10 w-10 items-center justify-center rounded-full ${darkMode ? 'bg-amber-300/10 text-amber-300' : 'bg-[#1d3557]/[0.08] text-[#1d3557]'}`}>
                  <Quote size={18} />
                </div>
                <p className={`flex-1 text-sm leading-7 ${darkMode ? 'text-white/75' : 'text-slate-700'}`}>{testimonial.quote}</p>
                <div className={`mt-6 flex items-center gap-3 border-t pt-4 ${darkMode ? 'border-white/10' : 'border-slate-200'}`}>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1d3557] text-xs font-semibold text-white">
                    {testimonial.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}
                  </span>
                  <div>
                    <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-slate-950'}`}>{testimonial.name}</p>
                    <p className={`mt-1 text-xs ${darkMode ? 'text-white/50' : 'text-slate-500'}`}>{testimonial.organisation}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="industries" className={`scroll-mt-24 border-y px-5 py-20 sm:px-8 sm:py-24 lg:px-12 ${darkMode ? 'border-white/10 bg-slate-950' : 'border-slate-200 bg-white'}`}>
        <div id="clients" className="mx-auto max-w-7xl scroll-mt-24">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <SectionHeading
              eyebrow="Clients & industries"
              title="Made to serve the people behind every profession."
              description="From classrooms to care settings and workplaces, we support organisations with dependable fabric and uniform solutions."
              dark={darkMode}
            />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {industries.map((industry, index) => (
                <motion.div
                  key={industry}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className={`flex min-h-20 items-center gap-3 rounded-2xl border px-4 py-4 text-sm font-medium transition-colors ${darkMode ? 'border-white/10 bg-white/[0.03] text-white/80 hover:border-amber-300/40' : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-500/50 hover:bg-white'}`}
                >
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${darkMode ? 'bg-white/10 text-amber-300' : 'bg-[#1d3557]/[0.08] text-[#1d3557]'}`}>
                    <Factory size={15} />
                  </span>
                  {industry}
                </motion.div>
              ))}
            </div>
          </div>
          <a
            href="/#contact"
            className={`mt-8 inline-flex items-center gap-2 text-sm font-semibold transition-colors ${darkMode ? 'text-amber-300 hover:text-amber-200' : 'text-[#1d3557] hover:text-[#9b7133]'}`}
          >
            Discuss your requirements <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className="bg-[#1d3557] px-5 py-14 text-white sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-300">Let's make something dependable</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Have a uniform or fabric requirement?</h2>
          </div>
          <a
            href="tel:+919890915839"
            className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-amber-300 px-7 text-sm font-semibold text-slate-950 transition hover:bg-amber-200 sm:self-auto"
          >
            <Phone size={16} /> Call us: +91 98909 15839
          </a>
        </div>
      </section>

    </div>
  );
}
