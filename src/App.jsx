import { useState, useEffect } from 'react'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentYear] = useState(new Date().getFullYear())

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.getElementById('navbar')
      if (window.scrollY > 50) {
        navbar?.classList.add('bg-black/95', 'backdrop-blur-md')
      } else {
        navbar?.classList.remove('bg-black/95', 'backdrop-blur-md')
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav
        id="navbar"
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div
              className="text-2xl font-bold text-gradient cursor-pointer"
              onClick={() => scrollToSection('home')}
            >
              AstitvaZ
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-white/80 hover:text-gold transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-white/80 hover:text-gold transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('ai-automation')}
                className="text-white/80 hover:text-gold transition-colors"
              >
                AI Automation
              </button>
              <button
                onClick={() => scrollToSection('process')}
                className="text-white/80 hover:text-gold transition-colors"
              >
                Process
              </button>
              <button
                onClick={() => scrollToSection('pricing')}
                className="text-white/80 hover:text-gold transition-colors"
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection('results')}
                className="text-white/80 hover:text-gold transition-colors"
              >
                Results
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-gold text-black px-6 py-2 rounded-lg font-semibold hover:bg-gold-light transition-all glow-gold-hover"
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-3">
              <button
                onClick={() => scrollToSection('home')}
                className="block w-full text-left text-white/80 hover:text-gold transition-colors py-2"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="block w-full text-left text-white/80 hover:text-gold transition-colors py-2"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('ai-automation')}
                className="block w-full text-left text-white/80 hover:text-gold transition-colors py-2"
              >
                AI Automation
              </button>
              <button
                onClick={() => scrollToSection('process')}
                className="block w-full text-left text-white/80 hover:text-gold transition-colors py-2"
              >
                Process
              </button>
              <button
                onClick={() => scrollToSection('pricing')}
                className="block w-full text-left text-white/80 hover:text-gold transition-colors py-2"
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection('results')}
                className="block w-full text-left text-white/80 hover:text-gold transition-colors py-2"
              >
                Results
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full bg-gold text-black px-6 py-2 rounded-lg font-semibold hover:bg-gold-light transition-all"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
      >
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gold/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                <span className="text-gradient">Inspiring</span>
                <br />
                Digital Growth.
              </h1>
              <p className="text-xl text-white/70 leading-relaxed">
                We help businesses transform with powerful websites, social media, and AI automation.
              </p>
              <p className="text-sm text-white/50">
                Websites, automation and digital growth for modern businesses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-gold text-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gold-light transition-all glow-gold-hover transform hover:scale-105"
                >
                  Book a Free Strategy Call
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="border-2 border-gold text-gold px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gold/10 transition-all transform hover:scale-105"
                >
                  View Services
                </button>
              </div>
            </div>
            <div className="hidden md:block relative">
              <div className="glass rounded-2xl p-8 space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-gold"></div>
                  <div className="w-3 h-3 rounded-full bg-white/20"></div>
                  <div className="w-3 h-3 rounded-full bg-white/20"></div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 bg-gold/20 rounded w-3/4"></div>
                  <div className="h-4 bg-white/10 rounded w-1/2"></div>
                  <div className="h-4 bg-white/10 rounded w-2/3"></div>
                  <div className="grid grid-cols-3 gap-2 mt-6">
                    <div className="h-20 bg-gold/10 rounded"></div>
                    <div className="h-20 bg-gold/20 rounded"></div>
                    <div className="h-20 bg-gold/10 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Digital Growth <span className="text-gradient">Services</span>
            </h2>
            <p className="text-xl text-white/70">
              End-to-end digital transformation under one roof.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Modern Websites',
                description: 'Conversion-focused, fast, and mobile-ready websites for growing brands.',
                icon: '🌐',
              },
              {
                title: 'Social Media Management',
                description: 'Content, reels, and campaigns designed to attract, engage, and convert.',
                icon: '📱',
              },
              {
                title: 'AI Automations',
                description: 'WhatsApp agents, lead capture flows, and smart follow-ups that work 24/7.',
                icon: '🤖',
              },
              {
                title: 'Digital Branding',
                description: 'From visual identity to digital presence, build a brand that stands out.',
                icon: '✨',
              },
            ].map((service, index) => (
              <div
                key={index}
                className="glass rounded-xl p-6 hover:border-gold/50 transition-all transform hover:scale-105 hover:glow-gold cursor-pointer"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gold">{service.title}</h3>
                <p className="text-white/70">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Automation Section */}
      <section
        id="ai-automation"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-black/50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              AI at the <span className="text-gradient">Core</span> of Your Business
            </h2>
            <p className="text-xl text-white/70">
              Turn conversations and clicks into customers with intelligent automation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {[
                'WhatsApp AI Assistant for queries and bookings.',
                'Lead capture and automatic follow-ups.',
                'AI-powered FAQ and support agent.',
                'Website chat agent connected to your business data.',
              ].map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-gold"></div>
                  </div>
                  <p className="text-lg text-white/80">{feature}</p>
                </div>
              ))}
            </div>

            <div className="glass rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm text-white/70">AI Assistant</span>
                </div>
                <div className="text-sm text-white/50">Online</div>
              </div>
              <div className="space-y-3">
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-white/90">Hi! I'm looking for website development services.</p>
                </div>
                <div className="bg-gold/20 rounded-lg p-4 ml-8">
                  <p className="text-white/90">Great! I can help with that. We offer modern, conversion-focused websites. Would you like to:</p>
                  <div className="mt-3 space-y-2">
                    <div className="bg-gold/10 rounded p-2 text-sm cursor-pointer hover:bg-gold/20 transition-colors">
                      📋 Book a free strategy call
                    </div>
                    <div className="bg-gold/10 rounded p-2 text-sm cursor-pointer hover:bg-gold/20 transition-colors">
                      💰 View pricing plans
                    </div>
                    <div className="bg-gold/10 rounded p-2 text-sm cursor-pointer hover:bg-gold/20 transition-colors">
                      📞 Speak with our team
                    </div>
                  </div>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-white/90">I'd like to book a strategy call.</p>
                </div>
                <div className="bg-gold/20 rounded-lg p-4 ml-8">
                  <p className="text-white/90">Perfect! I've scheduled a call for you. You'll receive a confirmation shortly. Is there anything else I can help with?</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section
        id="process"
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              How We <span className="text-gradient">Work</span>
            </h2>
            <p className="text-xl text-white/70">
              Simple, clear and outcome-driven.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Discover',
                description: 'Understand your business, goals and customers.',
                icon: '🔍',
              },
              {
                step: '02',
                title: 'Design',
                description: 'UX, UI, and content mapping for clarity and impact.',
                icon: '🎨',
              },
              {
                step: '03',
                title: 'Build',
                description: 'Websites, funnels, automations, and campaigns.',
                icon: '⚡',
              },
              {
                step: '04',
                title: 'Grow',
                description: 'Ongoing optimization, upgrades, and new implementations.',
                icon: '📈',
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-gold/50 to-transparent transform translate-x-4"></div>
                )}
                <div className="glass rounded-xl p-6 text-center hover:border-gold/50 transition-all transform hover:scale-105">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <div className="text-gold text-sm font-bold mb-2">{item.step}</div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-white/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section
        id="results"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black/50 to-black"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Built for <span className="text-gradient">Growth</span>
            </h2>
            <p className="text-xl text-white/70">
              Our implementations focus on performance, not just presence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                stat: 'Weeks',
                description: 'Launch-ready websites in weeks, not months.',
                highlight: 'Fast',
              },
              {
                stat: '100+',
                description: 'Built for 100+ future-ready businesses.',
                highlight: 'Trusted',
              },
              {
                stat: '24/7',
                description: 'AI-assisted workflows that reduce manual work.',
                highlight: 'Automated',
              },
              {
                stat: '360°',
                description: 'Designed for visibility across search, social, and chat.',
                highlight: 'Complete',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="glass rounded-xl p-8 text-center hover:border-gold/50 transition-all transform hover:scale-105"
              >
                <div className="text-4xl md:text-5xl font-bold text-gold mb-2">{item.stat}</div>
                <div className="text-gold/80 text-sm font-semibold mb-3">{item.highlight}</div>
                <p className="text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple, Transparent <span className="text-gradient">Plans</span>
            </h2>
            <p className="text-xl text-white/70">
              Choose the right starting point for your digital growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                description: 'For small businesses getting online.',
                features: [
                  '1 modern website (single/multi-page)',
                  'Basic WhatsApp integration',
                  'Basic social media setup',
                ],
                buttonText: 'Start with Starter',
                popular: false,
              },
              {
                name: 'Growth',
                description: 'For brands ready to scale.',
                features: [
                  'Website + landing pages',
                  'Ongoing social media content',
                  'Lead capture forms + basic CRM setup',
                ],
                buttonText: 'Start with Growth',
                popular: true,
              },
              {
                name: 'AI Prime',
                description: 'For businesses that want automation.',
                features: [
                  'Advanced AI WhatsApp Assistant',
                  'Website AI chat agent',
                  'Automated follow-ups & basic workflows',
                ],
                buttonText: 'Start with AI Prime',
                popular: false,
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`glass rounded-xl p-8 relative transform hover:scale-105 transition-all ${
                  plan.popular
                    ? 'border-2 border-gold glow-gold'
                    : 'hover:border-gold/50'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gold text-black px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2 text-gold">{plan.name}</h3>
                <p className="text-white/70 mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-gold mt-1">✓</span>
                      <span className="text-white/80">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="text-gold font-semibold mb-4">
                  Starting from ₹XX,XXX/month
                </div>
                <button
                  onClick={() => scrollToSection('contact')}
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    plan.popular
                      ? 'bg-gold text-black hover:bg-gold-light glow-gold-hover'
                      : 'border-2 border-gold text-gold hover:bg-gold/10'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-black/50"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Let's Build Your <span className="text-gradient">Digital Advantage</span>
            </h2>
            <p className="text-xl text-white/70">
              Tell us about your business, and we'll share a roadmap.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <form className="glass rounded-xl p-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gold">Name</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gold">Business Name</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  placeholder="Your business name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gold">Email</label>
                <input
                  type="email"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gold">Phone / WhatsApp</label>
                <input
                  type="tel"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gold">What are you looking for?</label>
                <textarea
                  rows="4"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gold text-black py-3 rounded-lg font-semibold hover:bg-gold-light transition-all glow-gold-hover"
              >
                Send Message
              </button>
            </form>

            <div className="space-y-6">
              <div className="glass rounded-xl p-8 text-center">
                <div className="text-4xl mb-4">💬</div>
                <h3 className="text-xl font-bold mb-3">Or message us on WhatsApp</h3>
                <p className="text-white/70 mb-6">
                  Get started faster with a quick chat on WhatsApp.
                </p>
                <a
                  href="#"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-white/60">
              © {currentYear} AstitvaZ. Inspiring Digital Growth.
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-white/60 hover:text-gold transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/60 hover:text-gold transition-colors">
                Terms
              </a>
              <a href="#" className="text-white/60 hover:text-gold transition-colors">
                LinkedIn
              </a>
              <a href="#" className="text-white/60 hover:text-gold transition-colors">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

