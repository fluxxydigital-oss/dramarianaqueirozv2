import React, { useState, useEffect } from 'react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('inicio');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const p = h > 0 ? (document.documentElement.scrollTop / h) * 100 : 0;
      setScrollProgress(p);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['areas', 'sobre', 'inicio', 'blog', 'faq', 'contato'];
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Substitua o envio por seu formulário ou serviço de e-mail (ex.: Formspree, Netlify Forms).');
  };

  return (
    <div className="bg-background text-on-surface font-body antialiased selection:bg-secondary-fixed selection:text-on-secondary-fixed min-h-screen">
      <a href="#areas" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:p-4 focus:bg-primary focus:text-on-primary focus:left-4 focus:top-4 focus:rounded-xl">Ir para o conteúdo</a>

      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#fbf9f5]/80 backdrop-blur-md shadow-brand">
        <nav className="flex justify-between items-center px-6 md:px-8 py-4 max-w-7xl mx-auto" aria-label="Principal">
          <a href="#inicio" className="flex items-center gap-2">
            <img src="/assets/images/retrato/logo.png" alt="Dra. Mariana" className="h-24 w-auto" />
          </a>
          <div id="nav-links" className="hidden md:flex items-center gap-8">
            <a className="nav-link font-headline text-sm tracking-wide uppercase font-medium text-primary/70 hover:text-primary-container transition-colors border-b-2 border-transparent pb-1 data-[active]:border-primary-container data-[active]:text-primary-container" href="#areas" data-active={activeSection === 'areas' ? '' : undefined}>Áreas</a>
            <a className="nav-link font-headline text-sm tracking-wide uppercase font-medium text-primary/70 hover:text-primary-container transition-colors border-b-2 border-transparent pb-1 data-[active]:border-primary-container data-[active]:text-primary-container" href="#sobre" data-active={activeSection === 'sobre' ? '' : undefined}>Sobre</a>
            <a className="nav-link font-headline text-sm tracking-wide uppercase font-medium text-primary/70 hover:text-primary-container transition-colors border-b-2 border-transparent pb-1 data-[active]:border-primary-container data-[active]:text-primary-container" href="#inicio" data-active={activeSection === 'inicio' ? '' : undefined}>Início</a>
            <a className="nav-link font-headline text-sm tracking-wide uppercase font-medium text-primary/70 hover:text-primary-container transition-colors border-b-2 border-transparent pb-1 data-[active]:border-primary-container data-[active]:text-primary-container" href="#blog" data-active={activeSection === 'blog' ? '' : undefined}>Blog</a>
            <a className="nav-link font-headline text-sm tracking-wide uppercase font-medium text-primary/70 hover:text-primary-container transition-colors border-b-2 border-transparent pb-1 data-[active]:border-primary-container data-[active]:text-primary-container" href="#contato" data-active={activeSection === 'contato' ? '' : undefined}>Contato</a>
            <a className="nav-link font-headline text-sm tracking-wide uppercase font-medium text-primary/70 hover:text-primary-container transition-colors border-b-2 border-transparent pb-1 data-[active]:border-primary-container data-[active]:text-primary-container" href="#faq" data-active={activeSection === 'faq' ? '' : undefined}>FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://wa.me/5521992436191" target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex bg-secondary text-on-secondary px-5 py-2.5 rounded-full font-medium text-sm hover:opacity-90 transition-opacity ripple-effect">WhatsApp</a>
            <button type="button" id="menu-btn" className="md:hidden p-2 rounded-xl text-primary hover:bg-surface-container-low" aria-expanded={isMobileMenuOpen} aria-controls="mobile-menu" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <span className="material-symbols-outlined text-3xl" aria-hidden="true">menu</span>
            </button>
          </div>
        </nav>
        <div id="mobile-menu" className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden border-t border-outline-variant/15 bg-[#fbf9f5]/95 backdrop-blur-md px-6 py-4 space-y-3 shadow-brand`}>
          <a className="block py-2 font-headline text-sm uppercase tracking-wide text-primary" href="#areas" onClick={() => setIsMobileMenuOpen(false)}>Áreas de atuação</a>
          <a className="block py-2 font-headline text-sm uppercase tracking-wide text-primary" href="#sobre" onClick={() => setIsMobileMenuOpen(false)}>Sobre mim</a>
          <a className="block py-2 font-headline text-sm uppercase tracking-wide text-primary" href="#inicio" onClick={() => setIsMobileMenuOpen(false)}>Início</a>
          <a className="block py-2 font-headline text-sm uppercase tracking-wide text-primary" href="#blog" onClick={() => setIsMobileMenuOpen(false)}>Blog</a>
          <a className="block py-2 font-headline text-sm uppercase tracking-wide text-primary" href="#contato" onClick={() => setIsMobileMenuOpen(false)}>Contato</a>
          <a className="block py-2 font-headline text-sm uppercase tracking-wide text-primary" href="#faq" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a>
          <a href="https://wa.me/5521992436191" target="_blank" rel="noopener noreferrer" className="inline-flex mt-2 bg-secondary text-on-secondary px-6 py-3 rounded-full font-medium text-sm">WhatsApp</a>
        </div>
      </header>

      <div className="fixed top-0 left-0 w-full h-1 z-[60] pointer-events-none" aria-hidden="true">
        <div id="scroll-progress" className="h-full bg-secondary-container transition-[width] duration-150" style={{ width: `${scrollProgress}%` }}></div>
      </div>

      <main>
        {/* Áreas */}
        <section id="areas" className="py-24 md:py-32 px-6 md:px-8 bg-surface-container-low pt-28 scroll-mt-24" aria-labelledby="areas-heading">
          <div className="max-w-7xl mx-auto">
            <header className="max-w-2xl mb-14 md:mb-20">
              <h2 id="areas-heading" className="text-4xl md:text-6xl font-headline font-bold text-primary tracking-tight leading-tight mb-6">Compromisso com o seu <span className="text-secondary italic">direito</span>.</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed font-light">Atuação especializada com um olhar humanizado e técnico para garantir dignidade e justiça em cada etapa do processo jurídico.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <article className="md:col-span-7 group relative overflow-hidden bg-surface-container-lowest rounded-3xl p-10 shadow-brand transition-all duration-500 hover:-translate-y-1 hover:shadow-xl border border-outline-variant/10">
                <span className="inline-block px-4 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold uppercase tracking-widest mb-6">Direito à saúde</span>
                <h3 className="text-3xl font-headline font-bold text-primary mb-4 leading-snug">TEA e direitos PCD</h3>
                <p className="text-on-surface-variant max-w-md leading-relaxed mb-8">Proteção integral para pessoas autistas e com deficiência. Atuamos na garantia de terapias, medicamentos e inclusão escolar.</p>
                <a href="#contato" className="inline-flex items-center gap-2 text-secondary font-medium group-hover:gap-3 transition-all">Falar sobre seu caso <span className="material-symbols-outlined">arrow_forward</span></a>
                <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-secondary/5 rounded-full blur-3xl group-hover:bg-secondary/10 transition-colors" aria-hidden="true"></div>
              </article>
              <article className="md:col-span-5 group relative overflow-hidden bg-surface-container-low rounded-3xl p-10 shadow-brand transition-all duration-500 hover:-translate-y-1 hover:shadow-xl border border-outline-variant/10">
                <span className="inline-block px-4 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-xs font-semibold uppercase tracking-widest mb-6">Campo e futuro</span>
                <h3 className="text-3xl font-headline font-bold text-primary mb-4 leading-snug">Previdenciário rural</h3>
                <p className="text-on-surface-variant leading-relaxed mb-8">Aposentadorias e auxílios para o trabalhador do campo. Protegendo quem cultiva o sustento do país.</p>
                <span className="material-symbols-outlined text-secondary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">psychiatry</span>
                <div className="absolute right-0 top-0 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none" aria-hidden="true">
                  <span className="material-symbols-outlined text-[120px]" style={{ fontVariationSettings: "'wght' 100" }}>agriculture</span>
                </div>
              </article>
              <article className="md:col-span-5 group relative overflow-hidden bg-primary-container rounded-3xl p-10 shadow-brand transition-all duration-500 hover:-translate-y-1 text-white border border-white/10">
                <span className="inline-block px-4 py-1 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-widest mb-6">Amparo social</span>
                <h3 className="text-3xl font-headline font-bold mb-4 leading-snug">BPC / LOAS</h3>
                <p className="text-white/80 leading-relaxed mb-8">Garantia do benefício assistencial para idosos e pessoas com deficiência em situação de vulnerabilidade.</p>
                <a href="#contato" className="inline-flex items-center gap-2 text-white/90 font-medium group-hover:gap-3 transition-all">Consultar requisitos <span className="material-symbols-outlined">open_in_new</span></a>
              </article>
              <article className="md:col-span-7 bg-surface-container-high rounded-3xl p-10 flex flex-col lg:flex-row items-center gap-10 group transition-all border border-outline-variant/10">
                <div className="hidden lg:block w-48 h-48 rounded-2xl overflow-hidden shrink-0 grayscale group-hover:grayscale-0 transition-all duration-700 shadow-brand">
                  <img className="w-full h-full object-cover" alt="Ambiente de escritório de advocacia" decoding="async" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTC7Pcd_moSdxYdqMHsduUZhBmDlLT1X-c-N4xX7vkJKteQXbKEzsF1yYd-G4OAYrUXRDWVJG-PZZRs9nqx6gdjM3sZ7vf-nXpRCEMPAuA2N2zNaw3HGf6R-7f_PR2T9awusAIiVFn-XsfdZolDNCfbm1fV4pxaCgUgmSaJEohcGuakz8vVh4tHRwjSv1br2O3bwRZkF9TCZZyhI5D2R0iPbPqJKR30l63BuTR8TA2b30sqcx8bhjH3yduXTLjwLOJIMj4p94cKXfO" />
                </div>
                <div>
                  <h3 className="text-2xl font-headline font-bold text-primary mb-2">Atendimento personalizado</h3>
                  <p className="text-on-surface-variant leading-relaxed">Cada caso é único. Oferecemos consultoria jurídica detalhada para entender suas necessidades específicas e construir a melhor estratégia.</p>
                </div>
              </article>
            </div>
            <figure className="mt-20 md:mt-28 max-w-4xl mx-auto text-center px-4">
              <span className="material-symbols-outlined text-secondary-container text-5xl mb-6" aria-hidden="true">format_quote</span>
              <blockquote className="text-2xl md:text-3xl font-headline font-medium text-primary italic leading-relaxed mb-8">“A verdadeira justiça não se faz apenas com leis, mas com empatia e a coragem de defender quem mais precisa.”</blockquote>
              <figcaption className="flex items-center justify-center gap-4 text-sm font-label uppercase tracking-[0.2em] text-on-surface-variant">
                <span className="h-px w-12 bg-outline-variant" aria-hidden="true"></span>
                Dra. Mariana — OAB/RJ 234.763
                <span className="h-px w-12 bg-outline-variant" aria-hidden="true"></span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Sobre */}
        <section id="sobre" className="py-24 md:py-32 px-6 md:px-8 bg-surface scroll-mt-24" aria-labelledby="sobre-heading">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary-fixed-dim/20 rounded-[2rem] blur-2xl group-hover:bg-primary-fixed-dim/30 transition-all duration-500" aria-hidden="true"></div>
              <div className="relative rounded-[1.5rem] overflow-hidden shadow-2xl">
                <img alt="Retrato profissional da Dra. Mariana" className="w-full aspect-[4/5] object-cover" decoding="async" src="/assets/images/retrato/dramariana.png" />
              </div>
              <aside className="absolute bottom-8 -right-4 md:-right-8 bg-surface-container-lowest/95 backdrop-blur-md p-6 rounded-2xl shadow-brand max-w-xs hidden md:block border border-outline-variant/10">
                <p className="font-headline text-primary text-lg italic leading-tight">“A advocacia não é sobre processos, é sobre pessoas e seus futuros.”</p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="w-10 h-px bg-outline-variant" aria-hidden="true"></span>
                  <span className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Dra. Mariana</span>
                </div>
              </aside>
            </div>
            <div className="space-y-8">
              <div>
                <p className="text-secondary font-label text-sm uppercase tracking-[0.2em] font-semibold mb-4">Minha história</p>
                <h2 id="sobre-heading" className="text-primary font-headline text-3xl md:text-5xl leading-tight font-bold">Advocacia com propósito e sensibilidade.</h2>
              </div>
              <div className="space-y-6 text-on-surface-variant leading-relaxed text-lg font-light">
                <p>Minha trajetória no Direito começou muito antes da graduação. Ela nasceu da observação das dificuldades enfrentadas por famílias que, assim como a minha, buscavam por justiça e dignidade em cenários de vulnerabilidade.</p>
                <p>Especializar-me em <span className="text-primary font-medium">Direitos do Autista (TEA)</span> e <span className="text-primary font-medium">Direito Rural</span> não foi uma escolha apenas técnica, mas uma missão de vida. Entendo que o tempo jurídico é diferente do tempo de uma criança que precisa de terapia ou de um produtor que depende da terra.</p>
                <div className="p-6 bg-surface-container-low rounded-2xl border-l-4 border-secondary italic text-primary-container">“Meu compromisso é transformar a complexidade das leis em resultados reais para quem mais precisa.”</div>
                <p>Acredito em um atendimento humanizado, onde o cliente não é apenas um número de processo, mas uma voz que merece ser ouvida e protegida com o máximo rigor técnico e empatia.</p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-fixed text-on-primary-fixed rounded-full text-sm font-medium"><span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span> OAB/RJ 234.763</span>
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-fixed text-on-secondary-fixed rounded-full text-sm font-medium"><span className="material-symbols-outlined text-sm">psychology</span> Especialista em TEA</span>
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-tertiary-fixed text-on-tertiary-fixed rounded-full text-sm font-medium"><span className="material-symbols-outlined text-sm">agriculture</span> Direito rural</span>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-24 md:mt-32">
            <div className="text-center mb-14">
              <h3 className="font-headline text-3xl text-primary font-bold">Formação e reconhecimento</h3>
              <div className="h-1 w-20 bg-secondary mx-auto mt-4 rounded-full" aria-hidden="true"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-brand hover:-translate-y-1 transition-transform border border-outline-variant/10">
                <div className="w-12 h-12 bg-primary-container text-on-primary-container rounded-xl flex items-center justify-center mb-6"><span className="material-symbols-outlined">school</span></div>
                <h4 className="font-headline text-xl text-primary font-bold mb-3">Mestra em Direitos Sociais</h4>
                <p className="text-on-surface-variant text-sm">Universidade de São Paulo (USP) — foco em acessibilidade e inclusão.</p>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-brand hover:-translate-y-1 transition-transform border border-outline-variant/10">
                <div className="w-12 h-12 bg-secondary-container text-on-secondary-container rounded-xl flex items-center justify-center mb-6"><span className="material-symbols-outlined">history_edu</span></div>
                <h4 className="font-headline text-xl text-primary font-bold mb-3">Pós-graduação em Agronegócio</h4>
                <p className="text-on-surface-variant text-sm">Especialização avançada em sucessão familiar e regularização fundiária.</p>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-brand hover:-translate-y-1 transition-transform border border-outline-variant/10">
                <div className="w-12 h-12 bg-tertiary-container text-on-tertiary-container rounded-xl flex items-center justify-center mb-6"><span className="material-symbols-outlined">award_star</span></div>
                <h4 className="font-headline text-xl text-primary font-bold mb-3">Certificação em TEA</h4>
                <p className="text-on-surface-variant text-sm">Capacitação jurídica especializada em direitos das pessoas com Transtorno do Espectro Autista.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Hero / Início */}
        <section id="inicio" className="relative min-h-screen flex items-center pt-24 md:pt-20 overflow-hidden bg-gradient-to-br from-primary via-primary-container to-secondary scroll-mt-24">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <img className="w-full h-full object-cover" alt="" decoding="async" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGtPXwYKdOYmdamF2xNoSE0Ats7_QWjZpJU9nAn_luj2d3sf3VkfFcl9zsc-wtEp_lET2YwLhMKCbZdSdh7g-OzJc0WIMGU-TQndRjHNVbqKT7s8pFhWxMvw1AwQWKmYF29N3hYyyPQlUcD6bVDaN9bM4fx1B-ElB3hWcgfFkdjktPnNTqmQqby3q7sZyerdmedzto6TUZhdodb0zFevflkUcF2hpsPnpuHc8jPUFvSSN4irYdXeW0OmANRBYBh0OpIbVWMWwcSkuZ" />
          </div>
          <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10 pb-16">
            <div className="space-y-8">
              <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight font-bold tracking-tight">Seus direitos merecem quem entende sua história</h1>
              <p className="font-body text-lg text-secondary-fixed/95 max-w-lg leading-relaxed">Advocacia humanizada com foco em Autismo (TEA) e Direito Rural. Unindo sensibilidade técnica e compromisso com sua causa.</p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a href="https://wa.me/5521992436191" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 bg-on-secondary-container text-primary px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-[1.02] transition-transform">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                  Tire suas dúvidas
                </a>
                <a href="#areas" className="inline-flex items-center justify-center border border-secondary-fixed/40 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-white/10 transition-colors">Conhecer áreas</a>
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl rotate-2">
                <img className="w-full h-[min(600px,70vh)] object-cover" alt="Família no campo ao amanhecer" decoding="async" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWyYGGpJn2utwMuA5--5jMERaC8lYleOgyhmonvb1_yBZB11VNqVu_EoG3vPla-1AI_swKOc8n-byRHhPv-e0--jXk-UNHWriRzJiLt3K-rMyPuSiXoXRr-6T1moLTkEZP_qMDhRpla0-uivY6BDxMFKyTtPreJlVhlorsAAWfQOEDg_wL4How70JycJ0rA6nulyWVfqKxodTFiKLBtv6TpgFKe8H6300tLF_o7op0VMEnzbk6-QlBdtK1ETVxCL_HWLdfE4CWUHMo" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-tertiary-fixed rounded-full opacity-30 blur-3xl -z-10" aria-hidden="true"></div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary-fixed rounded-full opacity-20 blur-3xl -z-10" aria-hidden="true"></div>
            </div>
          </div>
        </section>

        {/* Diferenciais */}
        <section className="py-24 md:py-32 px-6 md:px-8 bg-surface" aria-labelledby="diferenciais-heading">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 md:mb-20">
              <span className="text-secondary font-semibold tracking-widest uppercase text-xs">Diferenciais</span>
              <h2 id="diferenciais-heading" className="font-headline text-3xl md:text-5xl text-primary mt-4">Por que confiar na Dra. Mariana?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
              <div className="bg-surface-container-lowest p-8 md:p-10 rounded-3xl shadow-brand hover:shadow-xl transition-shadow border border-outline-variant/10">
                <div className="w-16 h-16 bg-primary-container rounded-xl flex items-center justify-center text-on-primary-container mb-6">
                  <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>diversity_1</span>
                </div>
                <h3 className="font-headline text-2xl text-primary mb-4">Foco no Autismo (TEA)</h3>
                <p className="text-on-surface-variant leading-relaxed">Atendimento especializado para famílias atípicas, garantindo o acesso a tratamentos, educação e benefícios fundamentais.</p>
              </div>
              <div className="bg-surface-container-lowest p-8 md:p-10 rounded-3xl shadow-brand hover:shadow-xl transition-shadow border border-outline-variant/10">
                <div className="w-16 h-16 bg-secondary-container rounded-xl flex items-center justify-center text-white mb-6">
                  <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>agriculture</span>
                </div>
                <h3 className="font-headline text-2xl text-primary mb-4">Experiência rural</h3>
                <p className="text-on-surface-variant leading-relaxed">Proteção jurídica para o homem e a mulher do campo, atuando em questões previdenciárias e sucessórias com propriedade.</p>
              </div>
              <div className="bg-surface-container-lowest p-8 md:p-10 rounded-3xl shadow-brand hover:shadow-xl transition-shadow border border-outline-variant/10">
                <div className="w-16 h-16 bg-tertiary-container rounded-xl flex items-center justify-center text-on-tertiary-container mb-6">
                  <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
                </div>
                <h3 className="font-headline text-2xl text-primary mb-4">Empatia real</h3>
                <p className="text-on-surface-variant leading-relaxed">Não somos apenas processos. Somos pessoas cuidando de pessoas com transparência e acolhimento humano.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Blog preview */}
        <section id="blog" className="py-24 md:py-32 px-6 md:px-8 bg-surface-container-low scroll-mt-24" aria-labelledby="blog-heading">
          <div className="max-w-7xl mx-auto">
            <header className="mb-14 md:mb-16 text-center md:text-left">
              <span className="inline-block px-4 py-1 rounded-full bg-secondary text-on-primary text-xs font-semibold tracking-widest uppercase mb-4">Informativo jurídico</span>
              <h2 id="blog-heading" className="font-headline text-3xl md:text-5xl font-bold text-primary leading-tight">Esclarecendo seus direitos com <span className="italic text-secondary">empatia e precisão</span></h2>
              <p className="text-on-surface-variant mt-4 max-w-2xl text-lg font-light">Artigos e guias sobre TEA, Direito Rural e BPC/LOAS. Conteúdo para orientar sua jornada — fale conosco para casos específicos.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              <article className="group flex flex-col bg-surface-container-lowest rounded-[2rem] overflow-hidden shadow-brand transition-all duration-500 hover:-translate-y-2 border border-outline-variant/10">
                <div className="relative h-56 overflow-hidden">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" decoding="async" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9kn1Kh9_VnPGGHpX0SV6bDp8c7Bdaa9VG3znFySeKS1hvU4EFb2VvYGhlDadU8IqGiw56EQVUwxNl8I-zW0i-s0ZGMhj8_5K00jvVEr_Rfw5WZGQkOje7hR33rz5gx5uW7voscy5SrHjSPHK7sBnzFiUWnqV519kQiLZU1CRgrNTte6o4ALCV4yMTG7J041JD4qX7RfL9_z_JAeg9rGs5O0js__S9rKnm6qt8MWXT5PeQ_vLriNDs-NxvmYZE5l4tYvxcU7I2ngBJ" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-white/90 backdrop-blur-md text-primary text-[10px] font-bold uppercase tracking-wider">Direitos TEA</span>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <time className="text-xs text-on-surface-variant font-medium mb-3" dateTime="2024-05-15">15 de maio, 2024</time>
                  <h3 className="font-headline text-xl font-bold text-primary leading-snug mb-4 group-hover:text-secondary transition-colors">Acesso a terapias pelo plano de saúde: o que a lei diz?</h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6 flex-grow line-clamp-3">Entenda como garantir o tratamento multidisciplinar completo para autismo, sem limitação de sessões e com cobertura integral pelos planos.</p>
                  <a href="#contato" className="text-sm font-bold text-secondary inline-flex items-center gap-2">Quer orientação? <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span></a>
                </div>
              </article>
              <article className="group flex flex-col bg-surface-container-lowest rounded-[2rem] overflow-hidden shadow-brand transition-all duration-500 hover:-translate-y-2 border border-outline-variant/10">
                <div className="relative h-56 overflow-hidden">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" decoding="async" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEesa3wEqz2eznivfoHso5t0cAGa-N71WGvv63W7PA6tjouGBIxh1dIGILMD095DlTdq0MmZzsEborwXDX8czgQqTy_YoNR4coY3RPS2kdIjuCBx4kLAQCxLrXJ_8Wa4r0fcWxWibQEzyantUMKlQraHD0e-Sm97CDTa5a1eytDagUOcZmPpKUVJns1pD9RBLsX-VGq3vZFzKxx2P4ZjhOhRxlu8BTA0WZdS_wphwMjbPggu-Z86ogKrhlmIkFR9Z7MFqw0vUIrhtR" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-white/90 backdrop-blur-md text-primary text-[10px] font-bold uppercase tracking-wider">Direito rural</span>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <time className="text-xs text-on-surface-variant font-medium mb-3" dateTime="2024-05-12">12 de maio, 2024</time>
                  <h3 className="font-headline text-xl font-bold text-primary leading-snug mb-4 group-hover:text-secondary transition-colors">Aposentadoria rural por idade: documentos essenciais</h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6 flex-grow line-clamp-3">Um guia para o segurado especial comprovar a atividade no campo e garantir o benefício previdenciário com mais segurança.</p>
                  <a href="#contato" className="text-sm font-bold text-secondary inline-flex items-center gap-2">Falar com o escritório <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span></a>
                </div>
              </article>
              <article className="group flex flex-col bg-surface-container-lowest rounded-[2rem] overflow-hidden shadow-brand transition-all duration-500 hover:-translate-y-2 border border-outline-variant/10 md:col-span-2 lg:col-span-1">
                <div className="relative h-56 overflow-hidden">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" decoding="async" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmBPmo0j6SomU36gpg3U-IZNB_0sZ4qIw3WhlYm0de79GOemLx8ZaT4ehOu00Ojj1vwjYg1QAv7PIXMyJU0xFLBAmxmDkFsl6tW_OCrrImi8U1l8aD0qiUltPPe4_vJ-f7w1KwL_85DmtmnMGRXQKRDr6ZyjTOiU9_2tPt51iVOV_RlzI9lgTr4GbXU3922nNdzZ01rE7WhSpPZ1Gd86ttYEFK84tTS7qnHE8cehQGVJvz0z9pYxdR54NbTcyQNjWFW4I4JW0mdh1Z" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-white/90 backdrop-blur-md text-primary text-[10px] font-bold uppercase tracking-wider">BPC LOAS</span>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <time className="text-xs text-on-surface-variant font-medium mb-3" dateTime="2024-05-08">8 de maio, 2024</time>
                  <h3 className="font-headline text-xl font-bold text-primary leading-snug mb-4 group-hover:text-secondary transition-colors">Critério de renda no BPC: o que mudou recentemente?</h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6 flex-grow line-clamp-3">Como decisões judiciais têm impactado a concessão do benefício para famílias em situação de vulnerabilidade.</p>
                  <a href="#contato" className="text-sm font-bold text-secondary inline-flex items-center gap-2">Tirar dúvidas <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span></a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section className="py-24 md:py-32 px-6 md:px-8 bg-surface" aria-labelledby="depoimentos-heading">
          <div className="max-w-7xl mx-auto">
            <h2 id="depoimentos-heading" className="font-headline text-3xl md:text-4xl text-center text-primary mb-14 md:mb-20">Histórias que transformamos</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              <figure className="bg-surface-container-lowest p-8 rounded-3xl shadow-brand border border-outline-variant/10 opacity-90 md:scale-95 md:opacity-80">
                <span className="text-secondary text-4xl font-headline" aria-hidden="true">“</span>
                <blockquote className="text-sm text-on-surface-variant italic mb-6 leading-relaxed">A Dra. Mariana foi fundamental para conseguirmos as terapias do meu filho. Muita sensibilidade.</blockquote>
                <figcaption className="font-bold text-primary">Carla S.</figcaption>
                <p className="text-xs text-outline mt-1">Mãe atípica</p>
              </figure>
              <figure className="bg-surface-container-lowest p-10 rounded-3xl shadow-2xl border-t-4 border-secondary md:scale-105 z-10">
                <span className="text-secondary text-5xl font-headline block mb-4" aria-hidden="true">“</span>
                <blockquote className="text-lg md:text-xl text-primary italic leading-relaxed mb-8">A dedicação aos direitos do meu pai no campo foi emocionante. Nunca fomos tão bem orientados e respeitados. Recomendo a todos os produtores rurais.</blockquote>
                <figcaption>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary-fixed shrink-0" aria-hidden="true"></div>
                    <div>
                      <div className="font-bold text-primary text-lg">Ricardo M.</div>
                      <div className="text-sm text-secondary">Produtor rural em MG</div>
                    </div>
                  </div>
                </figcaption>
              </figure>
              <figure className="bg-surface-container-lowest p-8 rounded-3xl shadow-brand border border-outline-variant/10 opacity-90 md:scale-95 md:opacity-80">
                <span className="text-secondary text-4xl font-headline" aria-hidden="true">“</span>
                <blockquote className="text-sm text-on-surface-variant italic mb-6 leading-relaxed">Conhecimento profundo das leis e uma paciência rara para explicar cada detalhe do processo.</blockquote>
                <figcaption className="font-bold text-primary">Ana Lucia</figcaption>
                <p className="text-xs text-outline mt-1">Pensionista</p>
              </figure>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-24 md:py-32 px-6 md:px-8 bg-surface-container-low scroll-mt-24" aria-labelledby="faq-heading">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <h2 id="faq-heading" className="font-headline text-3xl md:text-4xl text-primary">Dúvidas frequentes</h2>
              <p className="text-on-surface-variant mt-4">Respostas rápidas para as principais questões</p>
            </div>
            <div className="space-y-4">
              <div className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10 shadow-sm">
                <button type="button" className="faq-trigger w-full px-6 md:px-8 py-5 md:py-6 flex items-center justify-between gap-4 hover:bg-surface-container-high/50 transition-colors text-left group" aria-expanded={activeFaq === 1} aria-controls="faq-panel-1" id="faq-btn-1" onClick={() => toggleFaq(1)}>
                  <span className="font-medium text-base md:text-lg text-primary flex items-center gap-3 md:gap-4">
                    <span className="material-symbols-outlined text-secondary shrink-0">help</span>
                    Quais são os principais direitos garantidos para o TEA?
                  </span>
                  <span className="material-symbols-outlined shrink-0 transition-transform duration-200" data-chevron="true" aria-hidden="true">expand_more</span>
                </button>
                <div id="faq-panel-1" className="faq-panel px-6 md:px-14 pb-6 text-on-surface-variant leading-relaxed border-t border-outline-variant/10 bg-surface-container-high/30" role="region" aria-labelledby="faq-btn-1" hidden={activeFaq !== 1}>
                  <p className="pt-4">Pessoas com autismo possuem direitos que vão desde o acesso a tratamentos multidisciplinares ilimitados pelos planos de saúde até adaptações escolares e o Benefício de Prestação Continuada (BPC/LOAS) para famílias de baixa renda.</p>
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10 shadow-sm">
                <button type="button" className="faq-trigger w-full px-6 md:px-8 py-5 md:py-6 flex items-center justify-between gap-4 hover:bg-surface-container-high/50 transition-colors text-left group" aria-expanded={activeFaq === 2} aria-controls="faq-panel-2" id="faq-btn-2" onClick={() => toggleFaq(2)}>
                  <span className="font-medium text-base md:text-lg text-primary flex items-center gap-3 md:gap-4">
                    <span className="material-symbols-outlined text-secondary shrink-0">help</span>
                    Como funciona a aposentadoria para o trabalhador rural?
                  </span>
                  <span className="material-symbols-outlined shrink-0 transition-transform duration-200" data-chevron="true" aria-hidden="true">expand_more</span>
                </button>
                <div id="faq-panel-2" className="faq-panel px-6 md:px-14 pb-6 text-on-surface-variant leading-relaxed border-t border-outline-variant/10 bg-surface-container-high/30" role="region" aria-labelledby="faq-btn-2" hidden={activeFaq !== 2}>
                  <p className="pt-4">O segurado especial (rural) tem direito à aposentadoria por idade com tempo reduzido: 60 anos para homens e 55 anos para mulheres, desde que comprovada a atividade rural por pelo menos 15 anos.</p>
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10 shadow-sm">
                <button type="button" className="faq-trigger w-full px-6 md:px-8 py-5 md:py-6 flex items-center justify-between gap-4 hover:bg-surface-container-high/50 transition-colors text-left group" aria-expanded={activeFaq === 3} aria-controls="faq-panel-3" id="faq-btn-3" onClick={() => toggleFaq(3)}>
                  <span className="font-medium text-base md:text-lg text-primary flex items-center gap-3 md:gap-4">
                    <span className="material-symbols-outlined text-secondary shrink-0">help</span>
                    Atendem em todo o Brasil?
                  </span>
                  <span className="material-symbols-outlined shrink-0 transition-transform duration-200" data-chevron="true" aria-hidden="true">expand_more</span>
                </button>
                <div id="faq-panel-3" className="faq-panel px-6 md:px-14 pb-6 text-on-surface-variant leading-relaxed border-t border-outline-variant/10 bg-surface-container-high/30" role="region" aria-labelledby="faq-btn-3" hidden={activeFaq !== 3}>
                  <p className="pt-4">Sim. Com a digitalização dos processos judiciais, prestamos assessoria em todo o território nacional, com contato próximo por ferramentas digitais.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="py-24 md:py-32 px-6 md:px-8 bg-surface scroll-mt-24" aria-labelledby="contato-heading">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-[2rem] py-12 md:py-16 px-8 md:px-12 bg-gradient-to-br from-primary to-primary-container text-on-primary mb-16 md:mb-20 shadow-brand">
              <div className="relative z-10 max-w-2xl">
                <h2 id="contato-heading" className="font-headline text-3xl md:text-5xl font-bold tracking-tight mb-4">Estamos aqui para ouvir e amparar você.</h2>
                <p className="text-on-primary-container/95 text-lg leading-relaxed max-w-lg">Sua jornada jurídica merece um atendimento humanizado e especializado. Agende uma conversa sobre seus direitos.</p>
              </div>
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none hidden md:block">
                <img className="w-full h-full object-cover" alt="" decoding="async" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCL1iTZbz1rv2juYzJetaI9l6BJIO85dl-xBluz1eIWWGU6powRRGfsRiKQcpwKcEuwPU-5PTKjWwXt0AabrgeAfp6KiGlVeOnATdiwvotMPuoKYP8wy28yeSJ8gsWjWXtaAxxRhHD0L6Fum_rJCv0mst_330oZcTIFA4m3PFOPKtcU_HaErzEew81WiZmp-XTwS-yibBfoLasY5lS6qcLSbRTRTFcPFoh0MseknAuFoN73rLvmxX82EsJqX0UE6w6XhFKfVHHgVrr" />
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 bg-surface-container-lowest p-8 md:p-10 rounded-[2rem] shadow-brand border border-outline-variant/10">
                <h3 className="font-headline text-2xl font-bold text-primary mb-2">Envie uma mensagem</h3>
                <p className="text-on-surface-variant mb-8 font-light">Responderemos em até 24 horas úteis. Para urgências, use o WhatsApp.</p>
                <form className="space-y-6" action="#" method="post" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="nome" className="text-xs font-semibold uppercase tracking-wider text-outline px-1">Nome completo</label>
                      <input id="nome" name="nome" className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-secondary/20 transition-all placeholder:text-outline-variant" placeholder="Como podemos lhe chamar?" type="text" autoComplete="name" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-outline px-1">E-mail</label>
                      <input id="email" name="email" className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-secondary/20 transition-all placeholder:text-outline-variant" placeholder="seu@email.com" type="email" autoComplete="email" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="assunto" className="text-xs font-semibold uppercase tracking-wider text-outline px-1">Assunto</label>
                    <select id="assunto" name="assunto" className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-secondary/20 transition-all text-on-surface-variant">
                      <option>Direito dos autistas (TEA)</option>
                      <option>Direito rural e agrário</option>
                      <option>BPC / LOAS</option>
                      <option>Outros assuntos jurídicos</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="mensagem" className="text-xs font-semibold uppercase tracking-wider text-outline px-1">Sua mensagem</label>
                    <textarea id="mensagem" name="mensagem" className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-2 focus:ring-secondary/20 transition-all placeholder:text-outline-variant resize-none min-h-[140px]" placeholder="Conte-nos brevemente como podemos ajudar..." rows={5}></textarea>
                  </div>
                  <button type="submit" className="w-full bg-primary text-on-primary py-5 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-primary-container transition-all shadow-lg active:scale-[0.99] flex items-center justify-center gap-3 ripple-effect">
                    Enviar mensagem
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">send</span>
                  </button>
                </form>
              </div>
              <div className="lg:col-span-5 space-y-8">
                <a href="https://wa.me/5521992436191" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 bg-secondary-container p-8 rounded-[2rem] text-on-secondary-container shadow-xl hover:bg-secondary transition-colors group">
                  <div className="flex items-center gap-6 min-w-0">
                    <div className="bg-surface-container-lowest/20 p-4 rounded-full shrink-0" aria-hidden="true">
                      <span className="material-symbols-outlined text-4xl">chat_bubble</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium opacity-90 uppercase tracking-widest">WhatsApp prioritário</p>
                      <p className="text-xl md:text-2xl font-bold truncate">(21) 992436191</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-3xl shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true">arrow_forward</span>
                </a>
                <div className="grid gap-4">
                  <div className="flex items-start gap-4 p-6 bg-surface-container-low rounded-xl border border-outline-variant/10">
                    <span className="material-symbols-outlined text-secondary shrink-0" aria-hidden="true">mail</span>
                    <div>
                      <h4 className="font-bold text-primary">E-mail</h4>
                      <p className="text-on-surface-variant text-sm"><a className="hover:text-secondary transition-colors" href="mailto:marianapqueiroz.adv@hotmail.com">marianapqueiroz.adv@hotmail.com</a></p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-6 bg-surface-container-low rounded-xl border border-outline-variant/10">
                    <span className="material-symbols-outlined text-secondary shrink-0" aria-hidden="true">schedule</span>
                    <div>
                      <h4 className="font-bold text-primary">Atendimento</h4>
                      <p className="text-on-surface-variant text-sm">Segunda a sexta, 9h às 18h</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-6 bg-surface-container-low rounded-xl border border-outline-variant/10">
                    <span className="material-symbols-outlined text-secondary shrink-0" aria-hidden="true">location_on</span>
                    <div>
                      <h4 className="font-bold text-primary">Escritório</h4>
                      <p className="text-on-surface-variant text-sm">R. Barão de Mesquita, 314 — Tijuca<br />Rio de Janeiro, RJ, 20540-003</p>
                    </div>
                  </div>
                </div>
                <div className="bg-surface-container-high rounded-[2rem] p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-6 border border-outline-variant/10">
                  <div className="flex-1">
                    <h3 className="font-headline text-xl font-bold text-primary">Informativo jurídico</h3>
                    <p className="text-on-surface-variant text-sm mt-2">Artigos sobre direitos TEA e legislação rural no seu e-mail.</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                    <input className="flex-1 min-w-0 bg-surface-container-lowest border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/20 text-sm" placeholder="Seu melhor e-mail" type="email" autoComplete="email" />
                    <button type="button" className="bg-primary text-on-primary px-6 py-3 rounded-xl font-bold text-sm hover:bg-primary-container transition-all whitespace-nowrap">Assinar</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#001e40] text-[#fbf9f5] w-full relative pt-16 md:pt-20">
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180 pointer-events-none" aria-hidden="true">
          <svg className="relative block w-[calc(100%+1.3px)] h-[48px] md:h-[60px] fill-background" preserveAspectRatio="none" viewBox="0 0 1200 120">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
          </svg>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 md:px-12 pb-12 w-full max-w-7xl mx-auto pt-8">
          <div className="space-y-6">
            <div className="text-xl font-headline text-[#fbf9f5]">Dra. Mariana</div>
            <p className="text-sm leading-relaxed text-[#fbf9f5]/60">Defendendo os direitos de quem mais precisa com autoridade técnica e empatia. Especialista em TEA e Direito Rural.</p>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold text-sm uppercase tracking-widest text-[#0070ea]">Navegação</h4>
            <ul className="space-y-3 text-sm">
              <li><a className="text-[#fbf9f5]/60 hover:text-[#0070ea] transition-colors" href="#areas">Áreas de atuação</a></li>
              <li><a className="text-[#fbf9f5]/60 hover:text-[#0070ea] transition-colors" href="#sobre">Sobre mim</a></li>
              <li><a className="text-[#fbf9f5]/60 hover:text-[#0070ea] transition-colors" href="#inicio">Início</a></li>
              <li><a className="text-[#fbf9f5]/60 hover:text-[#0070ea] transition-colors" href="#blog">Blog</a></li>
              <li><a className="text-[#fbf9f5]/60 hover:text-[#0070ea] transition-colors" href="#contato">Contato</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold text-sm uppercase tracking-widest text-[#0070ea]">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a className="text-[#fbf9f5]/60 hover:text-[#0070ea] transition-colors" href="#">Termos de uso</a></li>
              <li><a className="text-[#fbf9f5]/60 hover:text-[#0070ea] transition-colors" href="#">Privacidade</a></li>
              <li><a className="text-[#fbf9f5]/60 hover:text-[#0070ea] transition-colors" href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold text-sm uppercase tracking-widest text-[#0070ea]">Contato</h4>
            <p className="text-sm text-[#fbf9f5]/60"><a href="mailto:marianapqueiroz.adv@hotmail.com" className="hover:text-[#0070ea]">marianapqueiroz.adv@hotmail.com</a></p>
            <p className="text-sm text-[#fbf9f5]/60"><a href="https://wa.me/5521992436191" className="hover:text-[#0070ea]" target="_blank" rel="noopener noreferrer">(21) 992436191</a></p>
          </div>
        </div>
        <div className="border-t border-white/5 py-8 text-center text-xs text-[#fbf9f5]/40 px-4">© 2026 Dra. Mariana — Advocacia humanizada. Todos os direitos reservados.</div>
      </footer>
    </div>
  );
}
