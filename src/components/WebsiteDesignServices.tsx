"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Globe,
  Smartphone,
  TrendingUp,
  Layers,
  Cloud,
  Headphones,
  ArrowRight,
  Check,
} from "lucide-react";
import { SectionLabel } from "./UIElements";
import { ServiceHero } from "./ServiceHero";

interface WebsiteDesignServicesProps {
  onGetStarted?: () => void;
}

const DISCLAIMER =
  "Delivered in collaboration with Hraize's technology development partner.";

export const WebsiteDesignServices: React.FC<WebsiteDesignServicesProps> = () => {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  // 6 Core IT Pillars (Interactive Image-Reveal Cards)
  const itServices = [
    {
      id: "web-seo",
      title: "Website Development & SEO",
      subtitle: "High-performance, responsive websites, CMS portals, and technical SEO built to convert.",
      image: "/it-web-dev.jpg",
      icon: Globe,
      details: [
        "Custom Web Design & Architecture",
        "Frontend & Backend Engineering",
        "Technical SEO & Speed Tuning",
        "CMS & E-Commerce Integration",
      ],
    },
    {
      id: "mobile-apps",
      title: "Mobile App Development",
      subtitle: "Native and cross-platform iOS & Android applications engineered for speed and scale.",
      image: "/it-mobile-apps.jpg",
      icon: Smartphone,
      details: [
        "Cross-Platform (Flutter & React Native)",
        "Native iOS & Android Engineering",
        "Clickable UI/UX Prototypes",
        "App Store & Play Store Deployment",
      ],
    },
    {
      id: "digital-marketing",
      title: "Digital Marketing & Growth",
      subtitle: "Data-driven search ads, paid social campaigns, and conversion-focused lead funnels.",
      image: "/it-digital-marketing.jpg",
      icon: TrendingUp,
      details: [
        "Google Ads & Search Marketing",
        "Brand Strategy & Visual Identity",
        "B2B Lead Gen & Paid Social",
        "Conversion Rate Optimization",
      ],
    },
    {
      id: "erp-solutions",
      title: "Enterprise ERP & CRM",
      subtitle: "Tailored ERP modules, automated approvals, and unified customer lifecycle workflows.",
      image: "/it-erp-solutions.jpg",
      icon: Layers,
      details: [
        "Custom ERP System Architecture",
        "Workflow & Approval Automation",
        "CRM & Deal Pipeline Tracking",
        "Role-Based Access & Audit Logs",
      ],
    },
    {
      id: "cloud-infra",
      title: "Cloud & Infrastructure",
      subtitle: "Resilient AWS/Azure setups, CI/CD pipelines, and automated multi-region backups.",
      image: "/it-cloud-infra.jpg",
      icon: Cloud,
      details: [
        "AWS, Azure & GCP Migration",
        "24/7 Server Health Monitoring",
        "Automated CI/CD Pipelines",
        "Multi-Region Backups & Recovery",
      ],
    },
    {
      id: "it-support",
      title: "Dedicated IT Support",
      subtitle: "Proactive 24/7 monitoring, security patching, and ongoing technical maintenance.",
      image: "/contact-1.png",
      icon: Headphones,
      details: [
        "Proactive Incident Resolution",
        "SSL & Security Patch Management",
        "Performance & Uptime Audits",
        "Dedicated Technical Support Desk",
      ],
    },
  ];

  // Smooth scroll to anchor on mount or hash change
  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace("#", "");
      if (!id) return;
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    const timer = setTimeout(scrollToHash, 250);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  return (
    <div className="bg-cream-100">
      {/* ============ COMMON SERVICE HERO ============ */}
      <ServiceHero
        label="Digital & IT"
        title="Digital IT"
        accentTitle="Services"
        description="Website development, mobile applications, performance marketing, ERP solutions, and cloud infrastructure."
        anchors={[
          { label: "Capabilities", href: "#capabilities" },
          { label: "Technology Partner", href: "#technology-partner" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* ============ 6 CORE IT PILLARS (3x2 CHECKERBOARD DESIGN) ============ */}
        <div id="capabilities" className="scroll-mt-24 mb-20 lg:mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <SectionLabel>Core IT Pillars</SectionLabel>
            <h2 className="mt-2 text-2xl sm:text-3xl font-black text-navy-900 uppercase tracking-tight">
              Digital IT Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {itServices.map((svc, idx) => {
              const Icon = svc.icon;
              const isActive = activeCard === svc.id;
              return (
                <motion.div
                  key={svc.id}
                  id={svc.id}
                  className="scroll-mt-28 relative h-[360px] rounded-2xl overflow-hidden cursor-pointer border border-navy-900/10 shadow-md group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  onHoverStart={() => setActiveCard(svc.id)}
                  onHoverEnd={() => setActiveCard(null)}
                  onClick={() => setActiveCard(isActive ? null : svc.id)}
                >
                  {/* Background image */}
                  <motion.div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${svc.image})` }}
                    animate={{ opacity: isActive ? 0 : 1 }}
                    whileHover={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                  />

                  {/* Gradient overlay on image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/40 to-transparent" />

                  {/* Title & summary - visible when collapsed at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-lg font-black text-white leading-tight">
                      {svc.title}
                    </h3>
                    <p className="mt-1 text-xs text-white/75 line-clamp-2 font-medium">
                      {svc.subtitle}
                    </p>
                  </div>

                  {/* Details overlay - appears on hover (desktop) or tap (mobile) */}
                  <motion.div
                    className="absolute inset-0 p-6 flex flex-col justify-between bg-navy-card"
                    animate={{
                      opacity: isActive ? 1 : 0,
                      pointerEvents: isActive ? "auto" : "none",
                    }}
                    whileHover={{ opacity: 1, pointerEvents: "auto" }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-600/20 text-sky-400">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h4 className="text-base font-black text-white leading-tight">
                          {svc.title}
                        </h4>
                      </div>

                      <p className="text-xs text-white/70 font-medium mb-4 leading-relaxed">
                        {svc.subtitle}
                      </p>

                      <ul className="space-y-2">
                        {svc.details.map((detail, di) => (
                          <li key={di} className="flex items-start gap-2">
                            <Check className="h-3.5 w-3.5 text-sky-400 mt-0.5 shrink-0" />
                            <span className="text-[11px] text-white/90 font-medium leading-snug">
                              {detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                      <Link
                        href={`/contact?tab=website-solutions&service=${svc.id}`}
                        className="inline-flex items-center gap-1 text-[11px] font-black uppercase text-sky-400 hover:text-white transition-colors"
                      >
                        Inquire Desk
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Technology Partner Disclaimer */}
        <div className="mb-16 flex justify-center">
          <div className="inline-flex max-w-2xl items-center gap-2.5 rounded-2xl border border-sky-600/25 bg-white/80 px-4 py-2 text-xs font-semibold text-navy-900/75 shadow-xs">
            <Globe className="h-4 w-4 shrink-0 text-sky-600" />
            <span>{DISCLAIMER}</span>
          </div>
        </div>

        {/* ============ BOTTOM CTA (MINIMAL & IMPACTFUL) ============ */}
        <div id="technology-partner" className="scroll-mt-24 rounded-3xl bg-white p-8 sm:p-10 text-center max-w-3xl mx-auto relative overflow-hidden shadow-xl border border-sky-600/20">
          <div className="relative">
            <SectionLabel>Technology Partnership</SectionLabel>
            <h3 className="mt-2 text-2xl sm:text-3xl font-black uppercase tracking-tight text-navy-900">
              Ready to Own Your Digital Future
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-navy-900/65 font-medium max-w-lg mx-auto leading-relaxed">
              Partner with Hraize and our technology development team for reliable, high-performance digital systems.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact?tab=consultation"
                className="inline-flex items-center gap-2 rounded-full bg-sky-600 text-white font-black hover:bg-sky-700 px-7 py-3 text-xs uppercase tracking-wider shadow-md shadow-sky-600/20 transition-all cursor-pointer"
              >
                Request a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              {/* <Link
                href="/contact?tab=quote&service=website"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 text-white font-black hover:bg-white/10 px-7 py-3 text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Get a Service Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
