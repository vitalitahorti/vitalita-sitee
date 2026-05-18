/**
 * Vitalita Hortifruti - Landing Page Comercial B2B
 * Design: Botanical Commerce - Orgânico contemporâneo com estética de mercado gourmet
 * Paleta: Verde profundo, creme quente, verde sage, amarelo dourado
 * Tipografia: Lora (serifada) + Outfit (sans-serif)
 */

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Clock,
  Truck,
  CheckCircle,
  MessageCircle,
  Leaf,
  ShieldCheck,
  CalendarCheck,
  Package,
  ChevronDown,
  Menu,
  X,
  Phone,
  ArrowRight,
  MapPin,
} from "lucide-react";

// Asset URLs
const LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663626981829/OqUNIAMuZYGgnepq.png";
const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663626981829/HGifLcKn2FFYWWC2CcveTQ/hero-hortifruti-79PSt67xPBYC2hN399oSw4.webp";
const DELIVERY_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663626981829/HGifLcKn2FFYWWC2CcveTQ/delivery-restaurant-FBJ9UxewKGkje6bk7fm57G.webp";
const CRATES_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663626981829/HGifLcKn2FFYWWC2CcveTQ/organized-crates-Ja9eRNAgKmYdZaCqhzKiMz.webp";
const MARKET_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663626981829/HGifLcKn2FFYWWC2CcveTQ/market-stocked-kE6jGcDmXcaXjTduSwPGnb.webp";
const PRODUCE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663626981829/HGifLcKn2FFYWWC2CcveTQ/fresh-produce-closeup-9i82CUxmVM6dV7siBdLLkc.webp";

const WHATSAPP_LINK = "https://wa.me/5515996198530?text=Olá! Gostaria de solicitar uma cotação de hortifruti para minha empresa.";
const PHONE_NUMBER = "+5515996198530";
const PHONE_DISPLAY = "(15) 99619-8530";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ========== HEADER ==========
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Início", href: "#inicio" },
    { label: "Como Funciona", href: "#como-funciona" },
    { label: "Diferenciais", href: "#diferenciais" },
    { label: "Segmentos", href: "#segmentos" },
    { label: "Produtos", href: "#produtos" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-2">
          <img
            src={LOGO_URL}
            alt="Vitalita Hortifruti"
            className="h-10 md:h-12 object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-[#2B4A2B] ${
                scrolled ? "text-[#5C4A3A]" : "text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#D4A843] hover:bg-[#C49A38] text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all hover:shadow-lg"
          >
            <MessageCircle size={16} />
            Solicitar Cotação
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 ${scrolled ? "text-[#2B4A2B]" : "text-white"}`}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-white border-t shadow-lg"
        >
          <nav className="container py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[#5C4A3A] font-medium py-2 hover:text-[#2B4A2B] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#D4A843] text-white font-semibold px-5 py-3 rounded-lg mt-2"
            >
              <MessageCircle size={16} />
              Solicitar Cotação
            </a>
          </nav>
        </motion.div>
      )}
    </header>
  );
}

// ========== HERO SECTION ==========
function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-[90vh] flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Hortifruti fresco organizado"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B3A1B]/90 via-[#1B3A1B]/70 to-[#1B3A1B]/40" />
      </div>

      <div className="container relative z-10 py-32 md:py-40">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-2 text-[#D4A843] font-medium text-sm mb-4 tracking-wide uppercase">
              <Leaf size={16} />
              Abastecimento inteligente para empresas
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Seu hortifruti abastecido{" "}
            <span className="text-[#D4A843]">sem você sair</span> da empresa.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-lg md:text-xl text-white/85 mb-8 leading-relaxed max-w-xl"
          >
            Reposição programada de frutas, legumes e verduras para restaurantes,
            mercados e empresas de alimentação. Você foca na operação, a Vitalita
            cuida do abastecimento.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#D4A843] hover:bg-[#C49A38] text-white font-semibold text-base px-7 py-4 rounded-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
            >
              <MessageCircle size={20} />
              Solicitar Cotação Teste
            </a>
            <a
              href="#como-funciona"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white/70 text-white font-medium text-base px-7 py-4 rounded-lg transition-all hover:bg-white/10"
            >
              Como Funciona
              <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40C240 80 480 100 720 80C960 60 1200 20 1440 40V100H0V40Z"
            fill="#FAF6EF"
          />
        </svg>
      </div>
    </section>
  );
}

// ========== PAIN POINTS SECTION ==========
function PainPointsSection() {
  const painPoints = [
    "Perco a manhã indo comprar hortifruti",
    "Meu fornecedor não mantém padrão",
    "Às vezes falta produto no meio do expediente",
    "Tenho que mandar funcionário buscar mercadoria",
    "Perco tempo que poderia estar usando na operação",
  ];

  return (
    <section className="py-16 md:py-24 bg-[#FAF6EF]">
      <div className="container">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-12">
          <motion.p variants={fadeInUp} className="text-[#D4A843] font-semibold text-sm uppercase tracking-wide mb-3">
            Você se identifica?
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-[#2B4A2B] mb-6"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Menos tempo comprando. Mais tempo vendendo.
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-[#5C4A3A]/80">
            Muitos empresários do setor alimentício enfrentam os mesmos problemas todos os dias:
          </motion.p>
        </AnimatedSection>

        <AnimatedSection className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {painPoints.map((pain, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="flex items-start gap-3 bg-white p-5 rounded-xl border border-[#2B4A2B]/10 shadow-sm"
            >
              <span className="text-red-400 mt-0.5 shrink-0">✕</span>
              <p className="text-[#5C4A3A] font-medium text-sm leading-relaxed">"{pain}"</p>
            </motion.div>
          ))}
        </AnimatedSection>

        <AnimatedSection className="text-center mt-12">
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-3 bg-[#2B4A2B] text-white px-6 py-4 rounded-xl">
            <CheckCircle size={20} className="text-[#D4A843] shrink-0" />
            <p className="font-medium text-sm md:text-base">
              A Vitalita resolve isso com abastecimento programado direto no seu estabelecimento.
            </p>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ========== HOW IT WORKS ==========
function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Você informa sua necessidade",
      description: "Diga quais produtos usa, o volume médio e os dias ideais de entrega para seu negócio.",
    },
    {
      number: "02",
      title: "Entendemos sua operação",
      description: "Analisamos o tipo de negócio, frequência de compra e montamos a melhor rotina de abastecimento.",
    },
    {
      number: "03",
      title: "Separamos produtos selecionados",
      description: "Escolhemos hortifruti fresco e de qualidade conforme sua lista e padrão exigido.",
    },
    {
      number: "04",
      title: "Entregamos no seu estabelecimento",
      description: "Receba diretamente no seu negócio, nos dias combinados, sem precisar sair para comprar.",
    },
  ];

  return (
    <section id="como-funciona" className="py-16 md:py-24 bg-[#FAF6EF]">
      <div className="container">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <motion.p variants={fadeInUp} className="text-[#D4A843] font-semibold text-sm uppercase tracking-wide mb-3">
            Simples e direto
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-[#2B4A2B] mb-4"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Como funciona o abastecimento
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-[#5C4A3A]/80">
            Em poucos passos, sua empresa passa a receber hortifruti selecionado sem correria.
          </motion.p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Steps */}
          <AnimatedSection className="space-y-6">
            {steps.map((step) => (
              <motion.div
                key={step.number}
                variants={fadeInUp}
                className="flex gap-5 items-start group"
              >
                <span
                  className="text-4xl font-bold text-[#2B4A2B]/15 group-hover:text-[#2B4A2B]/30 transition-colors shrink-0"
                  style={{ fontFamily: "'Lora', serif" }}
                >
                  {step.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[#2B4A2B] mb-1">{step.title}</h3>
                  <p className="text-[#5C4A3A]/75 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatedSection>

          {/* Image */}
          <AnimatedSection>
            <motion.div variants={fadeInUp} className="relative">
              <img
                src={DELIVERY_IMG}
                alt="Entrega de hortifruti em restaurante"
                className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-4 -left-4 bg-[#2B4A2B] text-white px-5 py-3 rounded-xl shadow-lg">
                <p className="text-sm font-semibold">Entrega programada</p>
                <p className="text-xs text-white/70">Direto no seu estabelecimento</p>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ========== DIFFERENTIALS ==========
function DifferentialsSection() {
  const differentials = [
    {
      icon: <CalendarCheck size={28} />,
      title: "Reposição Programada",
      description: "Defina os dias de entrega e receba hortifruti conforme a rotina do seu negócio, sem surpresas.",
    },
    {
      icon: <Clock size={28} />,
      title: "Economia de Tempo",
      description: "Pare de perder manhãs indo comprar. Seu estoque chega até você enquanto foca na operação.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Produtos Selecionados",
      description: "Hortifruti escolhido com critério de qualidade, frescor e aparência para seu tipo de negócio.",
    },
    {
      icon: <Truck size={28} />,
      title: "Entrega no Estabelecimento",
      description: "Receba diretamente no seu comércio, sem deslocamento, sem carregar caixas, sem perder tempo.",
    },
    {
      icon: <MessageCircle size={28} />,
      title: "Atendimento Direto",
      description: "Pedido e comunicação pelo WhatsApp, com contato direto com o responsável pela sua conta.",
    },
    {
      icon: <Package size={28} />,
      title: "Foco em Empresas",
      description: "Atendimento pensado para o ritmo e as necessidades de negócios que usam hortifruti com frequência.",
    },
  ];

  return (
    <section id="diferenciais" className="py-16 md:py-24 bg-[#2B4A2B] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#3D6B3D]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D4A843]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container relative z-10">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <motion.p variants={fadeInUp} className="text-[#D4A843] font-semibold text-sm uppercase tracking-wide mb-3">
            Por que a Vitalita
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Diferenciais que fazem a diferença na sua operação
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-white/70">
            Não vendemos apenas hortifruti. Oferecemos uma solução de abastecimento que resolve problemas reais do seu dia a dia.
          </motion.p>
        </AnimatedSection>

        <AnimatedSection className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentials.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-[#D4A843]/20 rounded-lg flex items-center justify-center text-[#D4A843] mb-4 group-hover:bg-[#D4A843]/30 transition-colors">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-white/65 leading-relaxed text-sm">{item.description}</p>
            </motion.div>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}

// ========== SEGMENTS ==========
function SegmentsSection() {
  const segments = [
    {
      title: "Restaurantes",
      description: "Hortifruti selecionado com entrega programada para sua equipe focar na cozinha e no atendimento.",
      image: DELIVERY_IMG,
    },
    {
      title: "Mercadinhos e Mercados",
      description: "Banca sempre abastecida e atrativa com reposição recorrente e produtos de boa aparência.",
      image: MARKET_IMG,
    },
    {
      title: "Padarias e Lanchonetes",
      description: "Abastecimento prático para manter sua produção diária de lanches, sucos e saladas sem correria.",
      image: CRATES_IMG,
    },
    {
      title: "Marmitarias",
      description: "Ingredientes frescos para sua produção, com compra recorrente e praticidade na rotina.",
      image: PRODUCE_IMG,
    },
  ];

  return (
    <section id="segmentos" className="py-16 md:py-24 bg-[#FAF6EF]">
      <div className="container">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <motion.p variants={fadeInUp} className="text-[#D4A843] font-semibold text-sm uppercase tracking-wide mb-3">
            Quem atendemos
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-[#2B4A2B] mb-4"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Abastecimento sob medida para cada segmento
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-[#5C4A3A]/80">
            Cada tipo de negócio tem uma rotina diferente. A Vitalita adapta o abastecimento conforme sua necessidade.
          </motion.p>
        </AnimatedSection>

        <AnimatedSection className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {segments.map((segment, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-sm border border-[#2B4A2B]/5 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden">
                  <img
                    src={segment.image}
                    alt={segment.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="sm:w-3/5 p-6 flex flex-col justify-center">
                  <h3 className="text-xl font-bold text-[#2B4A2B] mb-2" style={{ fontFamily: "'Lora', serif" }}>
                    {segment.title}
                  </h3>
                  <p className="text-[#5C4A3A]/75 leading-relaxed text-sm mb-4">{segment.description}</p>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#2B4A2B] font-semibold text-sm hover:text-[#D4A843] transition-colors"
                  >
                    Solicitar cotação <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}

// ========== PRODUCTS ==========
function ProductsSection() {
  const categories = [
    {
      title: "Verduras",
      items: ["Alface", "Couve", "Rúcula", "Cheiro-verde", "Brócolis", "Repolho", "Almeirão", "Escarola"],
    },
    {
      title: "Legumes",
      items: ["Tomate", "Cebola", "Batata", "Cenoura", "Pepino", "Abobrinha", "Pimentão", "Mandioca"],
    },
    {
      title: "Frutas",
      items: ["Banana", "Maçã", "Laranja", "Limão", "Mamão", "Melancia", "Abacaxi", "Manga"],
    },
  ];

  return (
    <section id="produtos" className="py-16 md:py-24 bg-white relative">
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 -translate-y-full">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full" preserveAspectRatio="none">
          <path d="M0 60H1440V20C1200 50 960 0 720 30C480 60 240 10 0 40V60Z" fill="white" />
        </svg>
      </div>

      <div className="container">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <motion.p variants={fadeInUp} className="text-[#D4A843] font-semibold text-sm uppercase tracking-wide mb-3">
            Nossos produtos
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-[#2B4A2B] mb-4"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Hortifruti selecionado para sua empresa
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-[#5C4A3A]/80">
            Trabalhamos com os principais itens de alto giro. Produtos específicos podem ser cotados sob demanda conforme disponibilidade.
          </motion.p>
        </AnimatedSection>

        <AnimatedSection className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="bg-[#FAF6EF] rounded-2xl p-6 border border-[#2B4A2B]/5"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-[#2B4A2B] rounded-lg flex items-center justify-center">
                  <Leaf size={18} className="text-[#D4A843]" />
                </div>
                <h3 className="text-xl font-bold text-[#2B4A2B]" style={{ fontFamily: "'Lora', serif" }}>
                  {cat.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item, j) => (
                  <span
                    key={j}
                    className="bg-white text-[#5C4A3A] text-sm px-3 py-1.5 rounded-full border border-[#2B4A2B]/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatedSection>

        <AnimatedSection className="text-center mt-10">
          <motion.p variants={fadeInUp} className="text-[#5C4A3A]/70 text-sm italic">
            Itens sob demanda disponíveis conforme sazonalidade e região. Consulte disponibilidade.
          </motion.p>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ========== REGION SECTION ==========
function RegionSection() {
  const cities = [
    "Campinas",
    "Barão Geraldo",
    "Paulínia",
    "Sumaré",
    "Hortolândia",
    "Valinhos",
    "Vinhedo",
  ];

  return (
    <section id="regiao" className="py-16 md:py-20 bg-[#FAF6EF]">
      <div className="container">
        <AnimatedSection className="text-center max-w-3xl mx-auto">
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 text-[#D4A843] font-semibold text-sm uppercase tracking-wide mb-3">
            <MapPin size={16} />
            Onde atendemos
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-[#2B4A2B] mb-4"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Região de atuação
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-[#5C4A3A]/80 mb-10">
            Atendemos empresas de alimentação na região metropolitana de Campinas com rotas organizadas de entrega.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-3">
            {cities.map((city, i) => (
              <span
                key={i}
                className="bg-white text-[#2B4A2B] font-medium text-sm px-5 py-2.5 rounded-full border border-[#2B4A2B]/10 shadow-sm"
              >
                {city}
              </span>
            ))}
          </motion.div>
          <motion.p variants={fadeInUp} className="text-[#5C4A3A]/60 text-sm mt-6 italic">
            Sua região não está na lista? Entre em contato para verificarmos disponibilidade.
          </motion.p>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ========== CTA SECTION ==========
function CTASection() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={CRATES_IMG} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#2B4A2B]/85" />
      </div>

      <div className="container relative z-10">
        <AnimatedSection className="text-center max-w-3xl mx-auto">
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-white mb-6"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Faça uma cotação teste com a Vitalita
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Envie a lista dos produtos que mais usa, nós montamos a cotação e entregamos no seu estabelecimento.
            Se fizer sentido, criamos uma rotina de abastecimento programado.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#D4A843] hover:bg-[#C49A38] text-white font-semibold text-base px-8 py-4 rounded-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
            >
              <MessageCircle size={20} />
              Pedir Cotação pelo WhatsApp
            </a>
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="inline-flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white/70 text-white font-medium text-base px-8 py-4 rounded-lg transition-all hover:bg-white/10"
            >
              <Phone size={18} />
              Ligar Agora
            </a>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ========== FAQ ==========
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Como funciona o pedido?",
      answer: "Você entra em contato pelo WhatsApp, informa os produtos que precisa e a frequência ideal de entrega. Montamos uma cotação e, se aprovada, organizamos a entrega conforme a rota disponível.",
    },
    {
      question: "Qual o pedido mínimo?",
      answer: "O pedido mínimo varia conforme a região e a rota de entrega. Entre em contato para verificarmos as condições para o seu estabelecimento.",
    },
    {
      question: "Vocês entregam todos os dias?",
      answer: "As entregas são organizadas por rota e frequência combinada com cada cliente. Definimos juntos os melhores dias para o abastecimento do seu negócio.",
    },
    {
      question: "Os preços são fixos?",
      answer: "Hortifruti tem variação natural de preço por safra, clima e mercado. Trabalhamos com transparência e buscamos sempre a melhor relação custo-benefício para nossos clientes.",
    },
    {
      question: "Posso fazer um teste antes de fechar?",
      answer: "Sim! Oferecemos cotação teste para que você avalie qualidade, pontualidade e praticidade do serviço antes de definir uma rotina de abastecimento.",
    },
    {
      question: "Quais tipos de empresa vocês atendem?",
      answer: "Atendemos restaurantes, marmitarias, padarias, lanchonetes, mercadinhos, pequenos mercados, cozinhas industriais e qualquer empresa que use hortifruti com frequência.",
    },
  ];

  return (
    <section id="faq" className="py-16 md:py-24 bg-[#FAF6EF]">
      <div className="container">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-12">
          <motion.p variants={fadeInUp} className="text-[#D4A843] font-semibold text-sm uppercase tracking-wide mb-3">
            Dúvidas frequentes
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-[#2B4A2B] mb-4"
            style={{ fontFamily: "'Lora', serif" }}
          >
            Perguntas que recebemos com frequência
          </motion.h2>
        </AnimatedSection>

        <AnimatedSection className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="bg-white rounded-xl border border-[#2B4A2B]/5 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-[#FAF6EF]/50 transition-colors"
              >
                <span className="font-semibold text-[#2B4A2B] pr-4">{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-[#5C4A3A]/50 shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-48 pb-5" : "max-h-0"
                }`}
              >
                <p className="px-5 text-[#5C4A3A]/75 leading-relaxed">{faq.answer}</p>
              </div>
            </motion.div>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}

// ========== FOOTER ==========
function Footer() {
  return (
    <footer className="bg-[#1B3A1B] text-white py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <img src={LOGO_URL} alt="Vitalita Hortifruti" className="h-12 mb-4 brightness-200" />
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Abastecimento inteligente de hortifruti para empresas de alimentação. Reposição programada, produtos selecionados, entrega no seu estabelecimento.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Navegação</h4>
            <nav className="flex flex-col gap-2">
              <a href="#inicio" className="text-white/60 hover:text-white text-sm transition-colors">Início</a>
              <a href="#como-funciona" className="text-white/60 hover:text-white text-sm transition-colors">Como Funciona</a>
              <a href="#diferenciais" className="text-white/60 hover:text-white text-sm transition-colors">Diferenciais</a>
              <a href="#segmentos" className="text-white/60 hover:text-white text-sm transition-colors">Segmentos</a>
              <a href="#produtos" className="text-white/60 hover:text-white text-sm transition-colors">Produtos</a>
              <a href="#faq" className="text-white/60 hover:text-white text-sm transition-colors">FAQ</a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contato</h4>
            <div className="space-y-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/60 hover:text-[#D4A843] text-sm transition-colors"
              >
                <MessageCircle size={16} />
                WhatsApp: {PHONE_DISPLAY}
              </a>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center gap-2 text-white/60 hover:text-[#D4A843] text-sm transition-colors"
              >
                <Phone size={16} />
                {PHONE_DISPLAY}
              </a>
            </div>
            <div className="mt-5">
              <h4 className="font-semibold text-white mb-3">Região de Atuação</h4>
              <p className="text-white/60 text-sm leading-relaxed">
                Campinas, Barão Geraldo, Paulínia, Sumaré, Hortolândia, Valinhos e Vinhedo.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Vitalita Hortifruti. Todos os direitos reservados.
          </p>
          <p className="text-white/40 text-xs">
            Abastecimento de hortifruti para empresas
          </p>
        </div>
      </div>
    </footer>
  );
}

// ========== WHATSAPP FLOATING BUTTON ==========
function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20BD5A] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
      title="Falar pelo WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
    </motion.a>
  );
}

// ========== MAIN PAGE ==========
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <PainPointsSection />
        <HowItWorksSection />
        <DifferentialsSection />
        <SegmentsSection />
        <ProductsSection />
        <RegionSection />
        <CTASection />
        <FAQSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
