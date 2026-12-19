"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Store, BarChart3, ScanLine, Trophy, Smartphone, Menu, Coffee, UtensilsCrossed, ShoppingBag, Shield, X, Calendar, LogIn, QrCode, Gamepad2, Gift, ArrowRight, TrendingUp, Users, Star, Zap, Target, ChevronRight, CheckCircle2, XCircle, Sparkles, Volume2, VolumeX, Play, Pause } from "lucide-react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useState, useEffect, useCallback, useRef } from "react";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { useLanguage } from "@/context/LanguageContext";
import { Logo } from "@/components/ui/logo";
import dynamic from "next/dynamic";

import PricingCards from "@/components/PricingCards";


export default function LandingPage() {
  const { t, language } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Hero video controls
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleMute = useCallback(() => {
    if (heroVideoRef.current) {
      heroVideoRef.current.muted = !heroVideoRef.current.muted;
      setIsMuted(heroVideoRef.current.muted);
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (heroVideoRef.current) {
      if (heroVideoRef.current.paused) {
        heroVideoRef.current.play();
        setIsPlaying(true);
      } else {
        heroVideoRef.current.pause();
        setIsPlaying(false);
      }
    }
  }, []);


  // Smooth scroll helper
  const smoothScrollTo = useCallback((targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Enable smooth scroll globally
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // â”€â”€â”€ Animated Count-Up Hook â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  function useCountUp(end: number, duration = 1800) {
    const [value, setValue] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const hasRun = useRef(false);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !hasRun.current) {
            hasRun.current = true;
            const start = performance.now();
            const step = (now: number) => {
              const t = Math.min((now - start) / duration, 1);
              // easeOutCubic
              const eased = 1 - Math.pow(1 - t, 3);
              setValue(Math.round(eased * end));
              if (t < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        },
        { threshold: 0.3 }
      );

      observer.observe(el);
      return () => observer.disconnect();
    }, [end, duration]);

    return { value, ref };
  }

  // Stats count-up instances
  const stat98 = useCountUp(98);
  const stat10 = useCountUp(10);
  const stat30 = useCountUp(30);
  const stat89 = useCountUp(89);

  // Scroll-triggered animation variants
  const smoothEase: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

  const scrollFadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: smoothEase }
    }
  };

  const scrollFadeIn = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' as const }
    }
  };

  const scrollStagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const scrollChild = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: smoothEase }
    }
  };

  const faqItems = [
    { q: t('faq_q_1'), a: t('faq_a_1') },
    { q: t('faq_q_2'), a: t('faq_a_2') },
    { q: t('faq_q_3'), a: t('faq_a_3') },
    { q: t('faq_q_4'), a: t('faq_a_4') },
    { q: t('faq_q_5'), a: t('faq_a_5') },
    { q: t('faq_q_6'), a: t('faq_a_6') },
    { q: t('faq_q_7'), a: t('faq_a_7') },
    { q: t('faq_q_8'), a: t('faq_a_8') },
    { q: t('faq_q_9'), a: t('faq_a_9') },
    { q: t('faq_q_10'), a: t('faq_a_10') }
  ];

  const useCases = [
    {
      icon: Coffee,
      title: t('use_case_1_title'),
      description: t('use_case_1_desc'),
      outcome: t('use_case_1_outcome')
    },
    {
      icon: UtensilsCrossed,
      title: t('use_case_2_title'),
      description: t('use_case_2_desc'),
      outcome: t('use_case_2_outcome')
    },
    {
      icon: ShoppingBag,
      title: t('use_case_3_title'),
      description: t('use_case_3_desc'),
      outcome: t('use_case_3_outcome')
    }
  ];

  return (
    <div className="relative overflow-hidden min-h-screen bg-background text-foreground selection:bg-purple-500/30">

      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />

        {/* Animated gradient orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-600/20 rounded-full blur-[120px] animate-blob" />
        <div className="absolute top-[10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px] animate-blob" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-indigo-600/15 rounded-full blur-[100px] animate-blob" style={{ animationDelay: '4s' }} />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />

        {/* Radial glow from center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] bg-gradient-radial from-purple-900/20 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full border-b border-border/40 bg-background/80 backdrop-blur-md z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <button onClick={() => smoothScrollTo('features')} className="hover:text-foreground transition-colors">{t('nav_features')}</button>
            <button onClick={() => smoothScrollTo('process')} className="hover:text-foreground transition-colors">{t('nav_how_it_works')}</button>
            <button onClick={() => smoothScrollTo('pricing')} className="hover:text-foreground transition-colors">{t('nav_pricing')}</button>
            <button onClick={() => smoothScrollTo('faq')} className="hover:text-foreground transition-colors">{t('nav_faq')}</button>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <ModeToggle />
            <LanguageSwitcher />
            <Link href="/login">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground transition-colors">
                <LogIn className="w-4 h-4 mr-2" />
                {t('nav_login')}
              </Button>
            </Link>
            <Button onClick={() => smoothScrollTo('pricing')} className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white cta-glow">
              {t('get_started')}
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Dialog open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="text-slate-600 dark:text-slate-300">
                  <Menu className="w-6 h-6" />
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white w-[90%] rounded-2xl top-[5%] translate-y-0 transition-all duration-300">
                <div className="flex flex-col space-y-4 py-8">
                  <button onClick={() => { setIsMobileMenuOpen(false); smoothScrollTo('features'); }} className="text-lg font-medium p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-left">{t('nav_features')}</button>
                  <button onClick={() => { setIsMobileMenuOpen(false); smoothScrollTo('process'); }} className="text-lg font-medium p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-left">{t('nav_how_it_works')}</button>
                  <button onClick={() => { setIsMobileMenuOpen(false); smoothScrollTo('pricing'); }} className="text-lg font-medium p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-left">{t('nav_pricing')}</button>
                  <button onClick={() => { setIsMobileMenuOpen(false); smoothScrollTo('faq'); }} className="text-lg font-medium p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-left">{t('nav_faq')}</button>
                  <div className="h-px bg-slate-200 dark:bg-slate-800 my-4" />
                  
                  {/* Toggles */}
                  <div className="flex items-center justify-between p-2">
                    <span className="text-lg font-medium">Theme & Language</span>
                    <div className="flex items-center gap-3">
                      <ModeToggle />
                      <LanguageSwitcher />
                    </div>
                  </div>

                  <Link onClick={() => setIsMobileMenuOpen(false)} href="/login" className="text-lg font-medium p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-center flex items-center justify-center gap-2">
                    <LogIn className="w-5 h-5" /> {t('nav_login')}
                  </Link>
                  <button onClick={() => { setIsMobileMenuOpen(false); smoothScrollTo('pricing'); }} className="text-lg font-medium p-2 bg-purple-600 text-white rounded-lg text-center mt-2">{t('get_started')}</button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>



      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32">
        {/* Sparkle particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-purple-400/40 rounded-full"
              style={{
                top: `${15 + Math.random() * 60}%`,
                left: `${10 + Math.random() * 80}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                y: [0, -30, -60],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: i * 0.8,
                ease: "easeOut" as const,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 text-center z-10 relative">
          {/* 7. Hero glow behind headline */}
          <div className="hero-glow" />

          <motion.div initial="initial" animate="animate" variants={stagger} className="max-w-4xl mx-auto space-y-8 relative z-10">



            <motion.h1 variants={fadeIn} className={`${language === 'ar' ? 'text-4xl md:text-5xl lg:text-6xl' : 'text-5xl md:text-7xl'} font-extrabold tracking-tighter leading-tight landing-headline`}>
              {t('hero_title_1')} <br />
              <span className="animate-gradient bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-[length:200%_auto] bg-clip-text text-transparent p-1">
                {t('hero_title_highlight')}
              </span>
            </motion.h1>

            <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed landing-subtitle">
              {t('hero_subtitle')}
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button onClick={() => smoothScrollTo('pricing')} size="lg" className="h-12 px-8 text-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-full font-bold cta-glow">
                {t('hero_cta_plans')}
              </Button>

            </motion.div>

            {/* Video Thumbnail Media Block â€” Enhanced with glow border */}
            <motion.div
              variants={fadeIn}
              className="mt-16 relative group"
            >
              {/* Animated gradient border glow */}
              <div className="absolute -inset-[2px] bg-gradient-to-r from-purple-500/60 via-blue-500/60 to-pink-500/60 rounded-2xl blur-sm opacity-50 group-hover:opacity-80 transition-opacity duration-700 animate-gradient bg-[length:200%_auto]" />
              <div className="absolute -inset-[1px] bg-gradient-to-r from-purple-500/40 via-blue-500/40 to-pink-500/40 rounded-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative p-2 bg-gradient-to-b from-card via-card/50 to-background rounded-2xl border border-border/0 shadow-2xl shadow-purple-900/20">
                <div className="bg-background rounded-xl overflow-hidden aspect-video relative border border-border/50">
                  <video
                    ref={heroVideoRef}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    width={1920}
                    height={1080}
                    // @ts-expect-error â€” fetchpriority is valid HTML but not yet in React's types
                    fetchpriority="high"
                    className="absolute inset-0 w-full h-full object-cover"
                  >
                    <source src="https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/Videos/Hero_2.webm" type="video/webm" />
                  </video>

                  {/* Floating video controls */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-2 z-10">
                    <button
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                      className="w-9 h-9 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-purple-500/30 text-white hover:bg-purple-600/60 hover:border-purple-400/50 transition-all duration-300 shadow-lg shadow-black/30 cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>
                    <button
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                      className="w-9 h-9 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-purple-500/30 text-white hover:bg-purple-600/60 hover:border-purple-400/50 transition-all duration-300 shadow-lg shadow-black/30 cursor-pointer"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Floating stat pills */}
              <div className="hidden md:block absolute -left-4 lg:-left-8 top-[20%] badge-float-1 z-20">
                <div className="px-4 py-2.5 rounded-xl bg-card/90 backdrop-blur-md landing-card flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-green-500/15 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  </div>
                  <span className="text-sm font-semibold text-foreground whitespace-nowrap">{t('hero_stat_1')}</span>
                </div>
              </div>
              <div className="hidden md:block absolute -right-4 lg:-right-8 top-[35%] badge-float-2 z-20">
                <div className="px-4 py-2.5 rounded-xl bg-card/90 backdrop-blur-md landing-card flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/15 flex items-center justify-center">
                    <Users className="w-4 h-4 text-purple-400" />
                  </div>
                  <span className="text-sm font-semibold text-foreground whitespace-nowrap">{t('hero_stat_2')}</span>
                </div>
              </div>
              <div className="hidden md:block absolute -left-2 lg:left-4 bottom-[10%] badge-float-3 z-20">
                <div className="px-4 py-2.5 rounded-xl bg-card/90 backdrop-blur-md landing-card flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-blue-400" />
                  </div>
                  <span className="text-sm font-semibold text-foreground whitespace-nowrap">{t('hero_stat_3')}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>



      {/* About Section (The Problem) */}
      <motion.section
        id="features"
        className="py-32 md:py-40 bg-background/50 backdrop-blur-sm relative overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollFadeUp}
      >
        {/* Subtle background accent */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

        <div className="container mx-auto px-4">
          {/* Section header — centered */}
          <motion.div className="text-center mb-16" variants={scrollFadeUp}>
            <span className="inline-block font-semibold uppercase text-red-400 mb-4 landing-section-label">{t('features_label')}</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-5 landing-headline">{t('features_title')}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed landing-subtitle">
              {t('features_desc')}
            </p>
          </motion.div>

          {/* Main content grid: Left = stat + comparison cards, Right = video */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">

            {/* Left column: Stat + comparison cards */}
            <motion.div className="space-y-8" variants={scrollFadeUp}>

              {/* Big animated stat */}
              <motion.div
                className="flex items-center gap-5"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-7xl md:text-8xl font-black bg-gradient-to-br from-red-400 via-red-500 to-orange-500 bg-clip-text text-transparent leading-none">
                  <span ref={stat98.ref}>{stat98.value}</span>%
                </div>
                <p className="text-muted-foreground text-lg leading-snug max-w-[200px]">
                  {t('features_stat_label')}
                </p>
              </motion.div>

              {/* Before / After comparison cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                {/* WITHOUT card */}
                <motion.div
                  className="relative bg-red-500/[0.04] border border-red-500/15 rounded-2xl p-5 space-y-4 shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_15px_35px_rgba(239,68,68,0.05)] hover:-translate-y-1 hover:scale-[1.01] transition-all duration-300 ease-out"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                >
                  <div className="flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-red-400" />
                    <h3 className="text-sm font-bold text-red-400 uppercase tracking-wide">{t('features_without_title')}</h3>
                  </div>
                  <ul className="space-y-3">
                    {[t('features_without_1'), t('features_without_2'), t('features_without_3')].map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-400/60 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* WITH card */}
                <motion.div
                  className="relative bg-green-500/[0.04] border border-green-500/15 rounded-2xl p-5 space-y-4 shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_15px_35px_rgba(34,197,94,0.05)] hover:-translate-y-1 hover:scale-[1.01] transition-all duration-300 ease-out"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25, duration: 0.5 }}
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <h3 className="text-sm font-bold text-green-400 uppercase tracking-wide">{t('features_with_title')}</h3>
                  </div>
                  <ul className="space-y-3">
                    {[t('features_with_1'), t('features_with_2'), t('features_with_3')].map((item, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-foreground/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Original feature list â€” kept as supporting copy */}
              <div className="flex flex-wrap gap-3 pt-2">
                {[t('features_list_1'), t('features_list_2'), t('features_list_3')].map((item, i) => (
                  <motion.div
                    key={i}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-purple-500/[0.06] border border-purple-500/15 text-sm text-foreground/80"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right column: Video (Steps.mp4) with glow border */}
            <motion.div
              className="relative group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Glow border */}
              <div className="absolute -inset-[2px] bg-gradient-to-r from-purple-500/40 via-blue-500/40 to-green-500/40 rounded-2xl blur-sm opacity-40 group-hover:opacity-70 transition-opacity duration-700" />
              <div className="absolute -inset-[1px] bg-gradient-to-r from-purple-500/30 via-blue-500/30 to-green-500/30 rounded-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-500" />

              <div className="relative rounded-2xl overflow-hidden border border-border/0 shadow-2xl shadow-purple-900/10 bg-card aspect-video flex items-center justify-center bg-slate-900 overflow-hidden">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  width={1920}
                  height={1080}
                  className="absolute inset-0 w-full h-full object-cover z-20 pointer-events-none"
                >
                  <source src="https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/Steps.mp4" type="video/mp4" />
                </video>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* How It Works Section */}
      <motion.section
        id="process"
        className="py-32 md:py-40 relative overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollFadeUp}
      >
        {/* Background accents */}
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-accent/20 to-accent/10 pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div className="text-center mb-20" variants={scrollFadeUp}>
            <span className="inline-block font-semibold uppercase text-purple-400 mb-4 landing-section-label">{t('section_label_process')}</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-5 landing-headline">{t('process_title')}</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto landing-subtitle">{t('process_subtitle')}</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto relative"
            variants={scrollStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Connecting line (desktop only) */}
            <div className="hidden md:block absolute top-[72px] left-[20%] right-[20%] h-[2px]">
              <div className="w-full h-full bg-gradient-to-r from-purple-500/40 via-blue-500/40 to-green-500/40 rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-green-500/20 blur-sm rounded-full" />
            </div>

            {/* Step 1: Scan */}
            <motion.div variants={scrollChild} className="relative group">
              <div className="bg-card/60 backdrop-blur-sm rounded-2xl p-8 h-full landing-card transition-all duration-500 ease-out text-center">
                {/* Step number */}
                <div className="relative mx-auto mb-6">
                  <div className="w-[88px] h-[88px] mx-auto rounded-full bg-gradient-to-br from-purple-500/20 to-purple-600/10 flex items-center justify-center border-2 border-purple-500/30 group-hover:border-purple-500/50 group-hover:from-purple-500/30 transition-all duration-500">
                    <QrCode className="w-10 h-10 text-purple-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-purple-600 text-white text-sm font-bold flex items-center justify-center step-number-shadow">1</div>
                </div>

                <h3 className="text-xl font-bold mb-3 text-foreground">{t('process_step_1_title')}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {t('process_step_1_desc')}
                </p>

                {/* Mini visual */}
                <div className="mx-auto p-3 rounded-xl bg-background/60 border border-border/40 inline-flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <QrCode className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="text-start">
                    <div className="font-medium text-foreground text-[13px]">{t('process_step_1_mini_title')}</div>
                    <div className="text-muted-foreground/70">{t('process_step_1_mini_desc')}</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Step 2: Play */}
            <motion.div variants={scrollChild} className="relative group">
              <div className="bg-card/60 backdrop-blur-sm rounded-2xl p-8 h-full landing-card transition-all duration-500 ease-out text-center">
                {/* Step number */}
                <div className="relative mx-auto mb-6">
                  <div className="w-[88px] h-[88px] mx-auto rounded-full bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center border-2 border-blue-500/30 group-hover:border-blue-500/50 group-hover:from-blue-500/30 transition-all duration-500">
                    <Gamepad2 className="w-10 h-10 text-blue-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center step-number-shadow">2</div>
                </div>

                <h3 className="text-xl font-bold mb-3 text-foreground">{t('process_step_2_title')}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {t('process_step_2_desc')}
                </p>

                {/* Mini visual */}
                <div className="mx-auto p-3 rounded-xl bg-background/60 border border-border/40 inline-flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div className="text-start">
                    <div className="font-medium text-foreground text-[13px]">{t('process_step_2_mini_title')}</div>
                    <div className="text-muted-foreground/70">{t('process_step_2_mini_desc')}</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Step 3: Collect */}
            <motion.div variants={scrollChild} className="relative group">
              <div className="bg-card/60 backdrop-blur-sm rounded-2xl p-8 h-full landing-card transition-all duration-500 ease-out text-center">
                {/* Step number */}
                <div className="relative mx-auto mb-6">
                  <div className="w-[88px] h-[88px] mx-auto rounded-full bg-gradient-to-br from-green-500/20 to-green-600/10 flex items-center justify-center border-2 border-green-500/30 group-hover:border-green-500/50 group-hover:from-green-500/30 transition-all duration-500">
                    <Gift className="w-10 h-10 text-green-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-green-600 text-white text-sm font-bold flex items-center justify-center step-number-shadow">3</div>
                </div>

                <h3 className="text-xl font-bold mb-3 text-foreground">{t('process_step_3_title')}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {t('process_step_3_desc')}
                </p>

                {/* Mini visual */}
                <div className="mx-auto p-3 rounded-xl bg-background/60 border border-border/40 inline-flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="text-start">
                    <div className="font-medium text-foreground text-[13px]">{t('process_step_3_mini_title')}</div>
                    <div className="text-muted-foreground/70">{t('process_step_3_mini_desc')}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            className="text-center mt-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <Button onClick={() => smoothScrollTo('pricing')} variant="outline" className="rounded-full px-6 h-11 text-sm border-border hover:border-purple-500/40 hover:bg-purple-500/5 transition-all">
              {t('process_cta')} <ArrowRight className="w-4 h-4 ms-2" />
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Flyer Showcase Section */}
      <motion.section
        className="py-32 md:py-40 relative overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollFadeUp}
      >
        {/* Background accents */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-900/5 to-background pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div className="text-center mb-16" variants={scrollFadeUp}>
            <span className="inline-block font-semibold uppercase text-pink-400 mb-4 landing-section-label">{t('showcase_label')}</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-5 landing-headline">{t('showcase_title')}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto landing-subtitle">{t('showcase_subtitle')}</p>
          </motion.div>

          <div className="space-y-20 max-w-5xl mx-auto">
            {/* Example 1: Twin Fragrance */}
            <motion.div variants={scrollFadeUp} className="relative group">
              <div className="absolute -inset-[1px] bg-gradient-to-r from-amber-500/30 to-yellow-500/30 rounded-3xl blur opacity-50 group-hover:opacity-100 transition duration-500" />
              <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 p-6 md:p-10 rounded-3xl flex flex-col md:flex-row items-center gap-8 md:gap-12 shadow-2xl">

                <div className="flex-1 w-full text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-sm font-medium mb-4 border border-amber-500/20">
                    <Sparkles className="w-4 h-4" /> {t('showcase_1_badge')}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{t('showcase_1_title')}</h3>
                  <p className="text-muted-foreground mb-6">{t('showcase_1_desc')}</p>
                </div>

                <div className="flex-1 w-full flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-10">
                  {/* Flyer (Larger) */}
                  <div className="relative w-72 sm:w-64 md:w-80 aspect-[1/1.4] rounded-xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10 transform sm:-rotate-2 group-hover:rotate-0 transition-transform duration-500">
                    <Image src="https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/Flayers/twinfragrance.png" alt="Twin Fragrance Flyer Design" fill sizes="(max-width: 640px) 288px, (max-width: 768px) 256px, 320px" className="object-cover" />
                  </div>

                  <div className="flex sm:flex-col items-center justify-center text-muted-foreground animate-pulse py-2 sm:py-0">
                    <ScanLine className="w-8 h-8 sm:mb-2 text-amber-400" />
                    <ArrowRight className="w-6 h-6 hidden sm:block text-amber-400/50" />
                  </div>

                  {/* Phone (Realistic) */}
                  <div className="relative w-44 sm:w-36 md:w-48 aspect-[1/2.1] rounded-[2rem] shadow-2xl shadow-black/50 border-[6px] border-slate-900 bg-slate-900 transform sm:rotate-2 group-hover:rotate-0 transition-transform duration-500">
                    {/* Screen */}
                    <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-background">
                      <Image src="https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/Flayers/1.jpeg" alt="Twin Fragrance Game Interface" fill sizes="(max-width: 640px) 176px, (max-width: 768px) 144px, 192px" className="object-cover" />
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Example 2: Library El Ihssane */}
            <motion.div variants={scrollFadeUp} className="relative group">
              <div className="absolute -inset-[1px] bg-gradient-to-r from-blue-500/30 to-indigo-500/30 rounded-3xl blur opacity-50 group-hover:opacity-100 transition duration-500" />
              <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 p-6 md:p-10 rounded-3xl flex flex-col md:flex-row-reverse items-center gap-8 md:gap-12 shadow-2xl">

                <div className="flex-1 w-full text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-4 border border-blue-500/20">
                    <Sparkles className="w-4 h-4" /> {t('showcase_2_badge')}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{t('showcase_2_title')}</h3>
                  <p className="text-muted-foreground mb-6">{t('showcase_2_desc')}</p>
                </div>

                <div className="flex-1 w-full flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-10">
                  {/* Flyer (Larger) */}
                  <div className="relative w-72 sm:w-64 md:w-80 aspect-[1/1.4] rounded-xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10 transform sm:-rotate-2 group-hover:rotate-0 transition-transform duration-500">
                    <Image src="https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/Flayers/ihssane.png" alt="Scratch and Win Flyer Design" fill sizes="(max-width: 640px) 288px, (max-width: 768px) 256px, 320px" className="object-cover" />
                  </div>

                  <div className="flex sm:flex-col items-center justify-center text-muted-foreground animate-pulse py-2 sm:py-0">
                    <ScanLine className="w-8 h-8 sm:mb-2 text-blue-400" />
                    <ArrowRight className="w-6 h-6 hidden sm:block text-blue-400/50" />
                  </div>

                  {/* Phone (Realistic) */}
                  <div className="relative w-44 sm:w-36 md:w-48 aspect-[1/2.1] rounded-[2rem] shadow-2xl shadow-black/50 border-[6px] border-slate-900 bg-slate-900 transform sm:rotate-2 group-hover:rotate-0 transition-transform duration-500">
                    {/* Screen */}
                    <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-background">
                      <Image src="https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/Flayers/2.jpeg" alt="Scratch and Win Game Interface" fill sizes="(max-width: 640px) 176px, (max-width: 768px) 144px, 192px" className="object-cover" />
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Example 3: Crusty */}
            <motion.div variants={scrollFadeUp} className="relative group">
              <div className="absolute -inset-[1px] bg-gradient-to-r from-red-500/30 to-orange-500/30 rounded-3xl blur opacity-50 group-hover:opacity-100 transition duration-500" />
              <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 p-6 md:p-10 rounded-3xl flex flex-col md:flex-row items-center gap-8 md:gap-12 shadow-2xl">

                <div className="flex-1 w-full text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-sm font-medium mb-4 border border-red-500/20">
                    <Sparkles className="w-4 h-4" /> {t('showcase_3_badge')}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{t('showcase_3_title')}</h3>
                  <p className="text-muted-foreground mb-6">{t('showcase_3_desc')}</p>
                </div>

                <div className="flex-1 w-full flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-10">
                  {/* Flyer (Larger) */}
                  <div className="relative w-72 sm:w-64 md:w-80 aspect-[1/1.4] rounded-xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10 transform sm:-rotate-2 group-hover:rotate-0 transition-transform duration-500">
                    <Image src="https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/Flayers/crusty.png" alt="Crusty Chicken Flyer Design" fill sizes="(max-width: 640px) 288px, (max-width: 768px) 256px, 320px" className="object-cover" />
                  </div>

                  <div className="flex sm:flex-col items-center justify-center text-muted-foreground animate-pulse py-2 sm:py-0">
                    <ScanLine className="w-8 h-8 sm:mb-2 text-red-400" />
                    <ArrowRight className="w-6 h-6 hidden sm:block text-red-400/50" />
                  </div>

                  {/* Phone (Realistic) */}
                  <div className="relative w-44 sm:w-36 md:w-48 aspect-[1/2.1] rounded-[2rem] shadow-2xl shadow-black/50 border-[6px] border-slate-900 bg-slate-900 transform sm:rotate-2 group-hover:rotate-0 transition-transform duration-500">
                    {/* Screen */}
                    <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-background">
                      <Image src="https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/Flayers/3.jpeg" alt="Crusty Chicken Game Interface" fill sizes="(max-width: 640px) 176px, (max-width: 768px) 144px, 192px" className="object-cover" />
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>

          </div>
        </div>
      </motion.section>

      {/* Built for Every Business Section */}
      <motion.section
        className="py-32 md:py-40 bg-background/50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollFadeUp}
      >
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" variants={scrollFadeUp}>
            <span className="inline-block font-semibold uppercase text-purple-400 mb-4 landing-section-label">{t('section_label_use_cases')}</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-5 landing-headline">{t('use_cases_title')}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto landing-subtitle">{t('use_cases_subtitle')}</p>
          </motion.div>

          <motion.div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto" variants={scrollStagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>

            {/* Cafés & Coffee Shops */}
            <motion.div variants={scrollChild} className="group">
              <div className="relative bg-card/60 backdrop-blur-sm border border-border/60 rounded-2xl overflow-hidden h-full hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-900/5 transition-all duration-500">
                {/* Color accent top bar */}
                <div className="h-1 bg-gradient-to-r from-amber-500 to-orange-500" />

                <div className="p-7">
                  {/* Header with icon */}
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 flex items-center justify-center flex-shrink-0 border border-amber-500/20 group-hover:border-amber-500/40 transition-colors">
                      <Coffee className="w-7 h-7 text-amber-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{t('use_case_1_title')}</h3>
                      <span className="inline-block mt-1 text-[11px] font-medium uppercase tracking-wide text-amber-400/80 bg-amber-500/10 px-2 py-0.5 rounded-full">{t('use_case_1_tag')}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {t('use_case_1_desc')}
                  </p>

                  {/* Example prizes */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {[t('use_case_1_prize_1'), t('use_case_1_prize_2'), t('use_case_1_prize_3')].map((prize) => (
                      <span key={prize} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/10">
                        🎁 {prize}
                      </span>
                    ))}
                  </div>

                  {/* Outcome stat */}
                  <div className="pt-5 border-t border-border/50 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-green-400">{t('use_case_1_stat')}</p>
                      <p className="text-[11px] text-muted-foreground">{t('use_case_1_stat_desc')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Restaurants & Dining */}
            <motion.div variants={scrollChild} className="group">
              <div className="relative bg-card/60 backdrop-blur-sm border border-white/[0.06] dark:border-white/[0.08] rounded-2xl overflow-hidden h-full shadow-[0_8px_30px_rgba(0,0,0,0.03)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.15)] hover:border-red-500/30 hover:shadow-[0_20px_40px_rgba(239,68,68,0.08)] dark:hover:shadow-[0_20px_40px_rgba(239,68,68,0.15)] hover:-translate-y-1.5 hover:scale-[1.01] transition-all duration-500 ease-out">
                {/* Color accent top bar */}
                <div className="h-1 bg-gradient-to-r from-red-500 to-pink-500" />

                <div className="p-7">
                  {/* Header with icon */}
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500/20 to-pink-500/10 flex items-center justify-center flex-shrink-0 border border-red-500/20 group-hover:border-red-500/40 transition-colors">
                      <UtensilsCrossed className="w-7 h-7 text-red-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{t('use_case_2_title')}</h3>
                      <span className="inline-block mt-1 text-[11px] font-medium uppercase tracking-wide text-red-400/80 bg-red-500/10 px-2 py-0.5 rounded-full">{t('use_case_2_tag')}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {t('use_case_2_desc')}
                  </p>

                  {/* Example prizes */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {[t('use_case_2_prize_1'), t('use_case_2_prize_2'), t('use_case_2_prize_3')].map((prize) => (
                      <span key={prize} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-red-500/10 text-red-300 border border-red-500/10">
                        🎁 {prize}
                      </span>
                    ))}
                  </div>

                  {/* Outcome stat */}
                  <div className="pt-5 border-t border-border/50 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
                      <Target className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-green-400">{t('use_case_2_stat')}</p>
                      <p className="text-[11px] text-muted-foreground">{t('use_case_2_stat_desc')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Retail Stores */}
            <motion.div variants={scrollChild} className="group">
              <div className="relative bg-card/60 backdrop-blur-sm border border-white/[0.06] dark:border-white/[0.08] rounded-2xl overflow-hidden h-full shadow-[0_8px_30px_rgba(0,0,0,0.03)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.15)] hover:border-blue-500/30 hover:shadow-[0_20px_40px_rgba(59,130,246,0.08)] dark:hover:shadow-[0_20px_40px_rgba(59,130,246,0.15)] hover:-translate-y-1.5 hover:scale-[1.01] transition-all duration-500 ease-out">
                {/* Color accent top bar */}
                <div className="h-1 bg-gradient-to-r from-blue-500 to-indigo-500" />

                <div className="p-7">
                  {/* Header with icon */}
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/10 flex items-center justify-center flex-shrink-0 border border-blue-500/20 group-hover:border-blue-500/40 transition-colors">
                      <ShoppingBag className="w-7 h-7 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{t('use_case_3_title')}</h3>
                      <span className="inline-block mt-1 text-[11px] font-medium uppercase tracking-wide text-blue-400/80 bg-blue-500/10 px-2 py-0.5 rounded-full">{t('use_case_3_tag')}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {t('use_case_3_desc')}
                  </p>

                  {/* Example prizes */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {[t('use_case_3_prize_1'), t('use_case_3_prize_2'), t('use_case_3_prize_3')].map((prize) => (
                      <span key={prize} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/10">
                        🎁 {prize}
                      </span>
                    ))}
                  </div>

                  {/* Outcome stat */}
                  <div className="pt-5 border-t border-border/50 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-green-400">{t('use_case_3_stat')}</p>
                      <p className="text-[11px] text-muted-foreground">{t('use_case_3_stat_desc')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </motion.div>

          {/* Bottom stats strip */}
          <motion.div
            className="grid grid-cols-3 max-w-3xl mx-auto mt-16 divide-x divide-border/40"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {[
              { num: stat10, suffix: '+', label: t('use_cases_stat_1_label') },
              { num: stat30, suffix: 's', label: t('use_cases_stat_2_label') },
              { num: stat89, suffix: '%', label: t('use_cases_stat_3_label') },
            ].map((stat, index) => (
              <div key={index} className="text-center px-4 py-2">
                <p className="text-2xl font-bold text-foreground"><span ref={stat.num.ref}>{stat.num.value}</span>{stat.suffix}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials / Social Proof */}
      <motion.section
        className="py-32 md:py-40 relative overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollFadeUp}
      >
        {/* Subtle background accent */}
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-accent/20 to-accent/10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div className="text-center mb-16" variants={scrollFadeUp}>
            <span className="inline-block font-semibold uppercase text-purple-400 mb-4 landing-section-label">{t('section_label_testimonials')}</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 landing-headline">{t('testimonials_title')}</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto landing-subtitle">{t('testimonials_subtitle')}</p>
          </motion.div>

          <motion.div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto" variants={scrollStagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>

            {/* Testimonial 1 — Sarah */}
            <motion.div variants={scrollChild} className="group">
              <div className="relative bg-card/60 backdrop-blur-sm rounded-2xl p-7 h-full flex flex-col landing-card transition-all duration-500 ease-out">
                {/* Quote mark */}
                <div className="absolute top-5 right-6 text-5xl font-serif text-purple-500/10 leading-none select-none">&ldquo;</div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground/90 leading-relaxed mb-6 flex-1 text-[15px]">
                  &ldquo;{t('testimonial_1_text')} <span className="text-purple-400 font-semibold">{t('testimonial_1_highlight')}</span>{t('testimonial_1_suffix')}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-5 border-t border-border/50">
                  <Image src="https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/avatar-sarah.png" alt={t('testimonial_1_name')} width={44} height={44} className="rounded-full object-cover ring-2 ring-purple-500/20" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground text-sm">{t('testimonial_1_name')}</p>
                      <svg className="w-4 h-4 text-blue-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    </div>
                    <p className="text-xs text-muted-foreground">{t('testimonial_1_role')}</p>
                  </div>
                  <span className="text-[11px] text-muted-foreground/60 whitespace-nowrap">{t('testimonial_1_time')}</span>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 2 — Marc (featured / highlighted) */}
            <motion.div variants={scrollChild} className="group">
              <div className="relative bg-gradient-to-b from-purple-500/[0.08] to-card/60 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-7 h-full flex flex-col shadow-[0_12px_40px_rgba(147,51,234,0.06)] dark:shadow-[0_12px_40px_rgba(147,51,234,0.2)] hover:border-purple-500/50 hover:shadow-[0_30px_60px_rgba(147,51,234,0.12)] dark:hover:shadow-[0_30px_60px_rgba(147,51,234,0.25)] hover:-translate-y-1.5 hover:scale-[1.01] transition-all duration-500 ease-out ring-1 ring-purple-500/10">
                {/* Quote mark */}
                <div className="absolute top-5 right-6 text-5xl font-serif text-purple-500/15 leading-none select-none">&ldquo;</div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground/90 leading-relaxed mb-6 flex-1 text-[15px]">
                  &ldquo;{t('testimonial_2_text')} <span className="text-purple-400 font-semibold">{t('testimonial_2_highlight')}</span>{t('testimonial_2_suffix')}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-5 border-t border-purple-500/10">
                  <Image src="https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/avatar-marc.png" alt={t('testimonial_2_name')} width={44} height={44} className="rounded-full object-cover ring-2 ring-purple-500/30" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground text-sm">{t('testimonial_2_name')}</p>
                      <svg className="w-4 h-4 text-blue-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    </div>
                    <p className="text-xs text-muted-foreground">{t('testimonial_2_role')}</p>
                  </div>
                  <span className="text-[11px] text-muted-foreground/60 whitespace-nowrap">{t('testimonial_2_time')}</span>
                </div>
              </div>
            </motion.div>

            {/* Testimonial 3 — Amina */}
            <motion.div variants={scrollChild} className="group">
              <div className="relative bg-card/60 backdrop-blur-sm rounded-2xl p-7 h-full flex flex-col landing-card transition-all duration-500 ease-out">
                {/* Quote mark */}
                <div className="absolute top-5 right-6 text-5xl font-serif text-purple-500/10 leading-none select-none">&ldquo;</div>

                {/* Stars — 4.5 stars */}
                <div className="flex gap-0.5 mb-5">
                  {[1, 2, 3, 4].map((s) => (
                    <svg key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                  {/* Half star */}
                  <svg className="w-4 h-4 text-yellow-400" viewBox="0 0 20 20">
                    <defs><linearGradient id="halfStar"><stop offset="50%" stopColor="currentColor" /><stop offset="50%" stopColor="transparent" /></linearGradient></defs>
                    <path fill="url(#halfStar)" stroke="currentColor" strokeWidth="0.5" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>

                {/* Quote */}
                <p className="text-foreground/90 leading-relaxed mb-6 flex-1 text-[15px]">
                  &ldquo;{t('testimonial_3_text')} <span className="text-purple-400 font-semibold">{t('testimonial_3_highlight')}</span>{t('testimonial_3_suffix')}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-5 border-t border-border/50">
                  <Image src="https://zlfpphjlpttfjhvdkadu.supabase.co/storage/v1/object/public/assets/avatar-amina.png" alt={t('testimonial_3_name')} width={44} height={44} className="rounded-full object-cover ring-2 ring-purple-500/20" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground text-sm">{t('testimonial_3_name')}</p>
                      <svg className="w-4 h-4 text-blue-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    </div>
                    <p className="text-xs text-muted-foreground">{t('testimonial_3_role')}</p>
                  </div>
                  <span className="text-[11px] text-muted-foreground/60 whitespace-nowrap">{t('testimonial_3_time')}</span>
                </div>
              </div>
            </motion.div>

          </motion.div>

          {/* Aggregate rating bar */}
          <motion.div
            className="flex items-center justify-center gap-3 mt-14 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg key={s} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              ))}
            </div>
            <span className="font-medium text-foreground">4.8/5</span>
            <span className="text-muted-foreground/60">&middot;</span>
            <span>{t('testimonials_aggregate')}</span>
          </motion.div>
        </div>
      </motion.section>

      {/* Pricing Section */}
      <div id="pricing">
        <motion.section
          className="py-32 md:py-40 relative overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={scrollFadeUp}
        >
          {/* Background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />

          <div className="container mx-auto px-4 relative z-10">
            <motion.div className="text-center max-w-2xl mx-auto mb-16" variants={scrollFadeUp}>
              <span className="inline-block font-semibold uppercase text-purple-400 mb-4 landing-section-label">{t('section_label_pricing')}</span>
              <h2 className="text-3xl md:text-5xl font-bold mb-5 landing-headline">{t('pricing_title')}</h2>
              <p className="text-muted-foreground text-lg landing-subtitle">{t('pricing_subtitle')}</p>
              <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
                <Shield className="w-4 h-4 text-green-400" />
                <span>{t('pricing_trust_line')}</span>
              </div>
            </motion.div>

            {/* Toggle + Plan Cards */}
            <PricingCards />

            {/* Money-back guarantee */}
            <motion.div
              className="flex items-center justify-center gap-2 mt-10 text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <Shield className="w-4 h-4 text-green-400" />
              <span>{t('pricing_guarantee')}</span>
            </motion.div>

            {/* CTA Banner */}
            <motion.div
              className="max-w-4xl mx-auto mt-20 relative group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {/* Gradient border effect */}
              <div className="absolute -inset-[1.5px] bg-gradient-to-r from-purple-500/60 via-blue-500/60 to-purple-500/60 rounded-2xl blur-[1.5px] opacity-75 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative p-8 md:p-10 rounded-2xl bg-card border border-white/[0.06] dark:border-white/[0.08] shadow-[0_15px_40px_rgba(0,0,0,0.06)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.35)] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-blue-900/5 to-purple-900/10 pointer-events-none" />
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="text-start">
                    <h3 className="text-2xl font-bold mb-2 text-foreground tracking-tight">{t('free_trial_title')}</h3>
                    <p className="text-muted-foreground text-sm max-w-md">{t('free_trial_desc')}</p>
                  </div>
                  <Link href="/free-trial" className="flex-shrink-0">
                    <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-xl h-12 px-8 cta-glow">
                      {t('start_trial')}
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      </div>


      {/* FAQ Section */}
      <motion.section
        id="faq"
        className="py-28 md:py-36 bg-background/50 border-t border-border backdrop-blur-sm"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollFadeUp}
      >
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.h2 className="text-3xl font-bold text-center mb-4 landing-headline" variants={scrollFadeUp}>{t('faq_title')}</motion.h2>
          <motion.p className="text-muted-foreground text-center mb-12 landing-subtitle" variants={scrollFadeIn}>{t('faq_subtitle')}</motion.p>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqItems.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <AccordionItem value={`item-${i}`} className="border border-white/[0.06] dark:border-white/[0.08] px-4 rounded-lg bg-card/50 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_8px_30px_rgba(147,51,234,0.03)] hover:border-purple-500/20 transition-all duration-300">
                  <AccordionTrigger className="text-foreground hover:no-underline hover:text-purple-400">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </motion.section>

      {/* CTA and Footer */}
      <motion.section
        className="py-28 md:py-36 bg-gradient-to-t from-purple-900/20 to-background border-b border-border"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={scrollFadeUp}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h2 className="text-4xl font-bold mb-6 landing-headline" variants={scrollFadeUp}>{t('final_cta_title')}</motion.h2>
          <motion.p className="text-muted-foreground mb-8 max-w-2xl mx-auto landing-subtitle" variants={scrollFadeIn}>{t('final_cta_subtitle')}</motion.p>
          <motion.div variants={scrollFadeUp}>
            <Link href="/dashboard">
              <Button size="lg" className="h-14 px-10 text-lg bg-foreground text-background hover:bg-muted rounded-full font-bold shadow-xl shadow-purple-900/20 hover:scale-105 active:scale-95 transition-all duration-300">
                {t('get_started')}
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      <footer className="py-12 bg-background text-muted-foreground text-sm">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <Logo />
          <div className="flex items-center gap-8">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Terms &amp; Conditions</Link>
            <a href="https://www.instagram.com/the_winspot/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
              Instagram
            </a>
          </div>
          <div>
            &copy; 2026 The Win Spot. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
