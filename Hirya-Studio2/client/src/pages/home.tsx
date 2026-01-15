import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, TrendingUp, Target, Zap, BarChart3 } from "lucide-react";
import { useState } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

function Navigation() {
  return (
    <motion.nav 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-5 flex items-center justify-between bg-background/80 backdrop-blur-md"
    >
      <a href="/" className="font-display text-xl font-semibold tracking-tight" data-testid="link-home">
        hirya
      </a>
      <div className="hidden md:flex items-center gap-10">
        <a href="#work" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-work">Work</a>
        <a href="#services" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-services">Services</a>
        <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about">About</a>
      </div>
      <a 
        href="#contact" 
        className="text-sm font-medium flex items-center gap-2 hover:gap-3 transition-all"
        data-testid="link-contact"
      >
        Let's talk <ArrowRight className="w-4 h-4" />
      </a>
    </motion.nav>
  );
}

function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-20">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial="initial"
          animate="animate"
          variants={stagger}
          className="space-y-8"
        >
          <motion.p 
            variants={fadeInUp}
            className="text-sm uppercase tracking-[0.2em] text-muted-foreground"
          >
            Ecommerce Advertising Agency
          </motion.p>
          
          <motion.h1 
            variants={fadeInUp}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-medium leading-[0.95] tracking-tight max-w-4xl text-balance"
          >
            We scale brands through performance advertising
          </motion.h1>
          
          <motion.p 
            variants={fadeInUp}
            className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed"
          >
            Strategic advertising for ecommerce brands ready to grow. 
            Data-driven campaigns that convert.
          </motion.p>
          
          <motion.div 
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <a 
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 py-4 text-sm font-medium hover:bg-foreground/90 transition-colors"
              data-testid="button-start-project"
            >
              Start a project <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="#work"
              className="inline-flex items-center justify-center gap-2 border border-border px-8 py-4 text-sm font-medium hover:bg-muted transition-colors"
              data-testid="button-view-work"
            >
              View our work
            </a>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-24 md:mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border pt-8"
        >
          {[
            { value: "150+", label: "Brands scaled" },
            { value: "8x", label: "Average ROAS" },
            { value: "$50M+", label: "Ad spend managed" },
            { value: "98%", label: "Client retention" },
          ].map((stat, i) => (
            <div key={i} className="space-y-1">
              <p className="font-display text-3xl md:text-4xl font-medium" data-testid={`text-stat-value-${i}`}>{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      icon: Target,
      title: "Paid Social",
      description: "Meta, TikTok, Pinterest. Full-funnel campaigns that capture attention and drive purchases."
    },
    {
      icon: TrendingUp,
      title: "Paid Search",
      description: "Google, Bing, Shopping. Intent-based advertising that captures ready-to-buy customers."
    },
    {
      icon: Zap,
      title: "Creative Strategy",
      description: "Scroll-stopping ads designed to convert. UGC, static, video—whatever works."
    },
    {
      icon: BarChart3,
      title: "Analytics & CRO",
      description: "Data infrastructure, attribution modeling, and conversion optimization that compound growth."
    }
  ];

  return (
    <section id="services" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">What we do</p>
          <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight max-w-2xl">
            Full-stack ecommerce advertising
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-px bg-border">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-background p-8 md:p-12 group cursor-pointer hover:bg-muted/50 transition-colors"
              data-testid={`card-service-${i}`}
            >
              <service.icon className="w-6 h-6 mb-6 text-muted-foreground group-hover:text-foreground transition-colors" />
              <h3 className="font-display text-xl font-medium mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  const projects = [
    {
      brand: "Lumina Skincare",
      category: "Beauty & Wellness",
      result: "312% revenue increase",
      image: "linear-gradient(135deg, #e8e4df 0%, #d4cfc8 100%)"
    },
    {
      brand: "Volta Athletics",
      category: "Fitness Apparel",
      result: "9.2x ROAS",
      image: "linear-gradient(135deg, #d4d4d4 0%, #a8a8a8 100%)"
    },
    {
      brand: "Herbalist",
      category: "Food & Beverage",
      result: "$2.4M in 6 months",
      image: "linear-gradient(135deg, #dde4db 0%, #c4ccc2 100%)"
    }
  ];

  return (
    <section id="work" className="py-32 px-6 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-end mb-16"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-background/60 mb-4">Selected work</p>
            <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight">
              Case studies
            </h2>
          </div>
          <a 
            href="#contact" 
            className="hidden md:flex items-center gap-2 text-sm text-background/60 hover:text-background transition-colors"
            data-testid="link-all-work"
          >
            View all work <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
        
        <div className="space-y-4">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group cursor-pointer"
              data-testid={`card-project-${i}`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between py-8 border-b border-background/20 group-hover:border-background/40 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12">
                  <div 
                    className="w-20 h-20 rounded-sm flex-shrink-0"
                    style={{ background: project.image }}
                  />
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl font-medium mb-1">{project.brand}</h3>
                    <p className="text-sm text-background/60">{project.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8 mt-4 md:mt-0">
                  <span className="text-lg font-display">{project.result}</span>
                  <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">About us</p>
            <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight mb-8">
              We're not an agency. We're growth partners.
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hirya was founded on a simple belief: ecommerce brands deserve advertising partners who are as invested in their success as they are.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We're a team of performance marketers, creative strategists, and data analysts who've collectively managed over $50M in ad spend across DTC, retail, and B2B ecommerce.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              No fluff. No vanity metrics. Just profitable, scalable growth.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formState);
  };

  return (
    <section id="contact" className="py-32 px-6 bg-muted/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">Get in touch</p>
            <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight mb-6">
              Ready to scale?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Tell us about your brand and goals. We'll get back to you within 24 hours with an initial assessment.
            </p>
            <div className="space-y-4 text-muted-foreground">
              <p>hello@hirya.agency</p>
              <p>New York • London • Berlin</p>
            </div>
          </motion.div>
          
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="text-sm text-muted-foreground mb-2 block">Name</label>
                <input
                  id="name"
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-foreground transition-colors"
                  placeholder="Your name"
                  data-testid="input-name"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm text-muted-foreground mb-2 block">Email</label>
                <input
                  id="email"
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-foreground transition-colors"
                  placeholder="you@company.com"
                  data-testid="input-email"
                />
              </div>
            </div>
            <div>
              <label htmlFor="company" className="text-sm text-muted-foreground mb-2 block">Company</label>
              <input
                id="company"
                type="text"
                value={formState.company}
                onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-foreground transition-colors"
                placeholder="Your brand"
                data-testid="input-company"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-sm text-muted-foreground mb-2 block">Message</label>
              <textarea
                id="message"
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                rows={4}
                className="w-full bg-transparent border-b border-border py-3 focus:outline-none focus:border-foreground transition-colors resize-none"
                placeholder="Tell us about your goals..."
                data-testid="input-message"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 py-4 text-sm font-medium hover:bg-foreground/90 transition-colors w-full sm:w-auto"
              data-testid="button-submit"
            >
              Send message <ArrowRight className="w-4 h-4" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-8">
          <span className="font-display text-lg font-semibold">hirya</span>
          <span className="text-sm text-muted-foreground">© 2026</span>
        </div>
        <div className="flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors" data-testid="link-twitter">Twitter</a>
          <a href="#" className="hover:text-foreground transition-colors" data-testid="link-linkedin">LinkedIn</a>
          <a href="#" className="hover:text-foreground transition-colors" data-testid="link-instagram">Instagram</a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Services />
      <Work />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
