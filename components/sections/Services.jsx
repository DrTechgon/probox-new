'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Brain, ChevronRight, Cloud, Cpu, Network, Server, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { services } from '@/data/site-data';

const iconMap = {
  Brain,
  Server,
  Shield,
  Cpu,
  Network,
  Cloud
};

const serviceCategories = [
  {
    id: 'all',
    label: 'All Solutions',
    description: 'A complete view of the PROBOX delivery stack.',
  },
  {
    id: 'technology',
    label: 'AI & IIoT',
    description: 'Intelligent products, automation, and operational visibility.',
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure',
    description: 'Core systems, networks, and managed operations.',
  },
  {
    id: 'security',
    label: 'Security',
    description: 'Enterprise protection, compliance, and response readiness.',
  },
  {
    id: 'cloud',
    label: 'Cloud',
    description: 'Migration, optimization, and scalable delivery environments.',
  },
];

const serviceCategoryLookup = Object.fromEntries(
  serviceCategories
    .filter((category) => category.id !== 'all')
    .map((category) => [category.id, category])
);

const serviceThemes = {
  technology: {
    rail: 'from-orange-500 via-orange-400 to-blue-600',
    icon: 'from-slate-900 to-slate-700',
    badge: 'border-blue-200 bg-blue-50 text-blue-700',
    chip: 'border-blue-200 bg-blue-50 text-blue-700',
    preview: 'from-slate-950/6 via-slate-900/4 to-slate-900/28',
    panel: 'from-white via-slate-50 to-slate-50',
    signal: 'AI & Automation'
  },
  infrastructure: {
    rail: 'from-orange-500 via-orange-400 to-blue-600',
    icon: 'from-slate-900 to-slate-700',
    badge: 'border-orange-200 bg-orange-50 text-orange-700',
    chip: 'border-orange-200 bg-orange-50 text-orange-700',
    preview: 'from-slate-950/6 via-slate-900/4 to-slate-900/28',
    panel: 'from-white via-slate-50 to-slate-50',
    signal: 'Operational resilience'
  },
  security: {
    rail: 'from-orange-500 via-orange-400 to-blue-600',
    icon: 'from-slate-900 to-slate-700',
    badge: 'border-slate-200 bg-slate-100 text-slate-700',
    chip: 'border-slate-200 bg-slate-100 text-slate-700',
    preview: 'from-slate-950/6 via-slate-900/4 to-slate-900/28',
    panel: 'from-white via-slate-50 to-slate-50',
    signal: 'Risk containment'
  },
  cloud: {
    rail: 'from-orange-500 via-orange-400 to-blue-600',
    icon: 'from-slate-900 to-slate-700',
    badge: 'border-sky-200 bg-sky-50 text-sky-700',
    chip: 'border-sky-200 bg-sky-50 text-sky-700',
    preview: 'from-slate-950/6 via-slate-900/4 to-slate-900/28',
    panel: 'from-white via-slate-50 to-slate-50',
    signal: 'Elastic scale'
  },
  default: {
    rail: 'from-orange-500 via-orange-400 to-blue-600',
    icon: 'from-slate-700 to-slate-900',
    badge: 'border-slate-200 bg-slate-50 text-slate-700',
    chip: 'border-slate-200 bg-slate-50 text-slate-700',
    preview: 'from-slate-950/6 via-slate-900/4 to-slate-900/28',
    panel: 'from-white via-slate-50 to-slate-50',
    signal: 'Enterprise delivery'
  }
};

export default function Services({ showAll = false }) {
  const [activeServiceId, setActiveServiceId] = useState(services[0]?.id ?? '');

  const displayedServices = showAll ? services : services.slice(0, 6);
  const activeService = displayedServices.find((service) => service.id === activeServiceId) ?? displayedServices[0] ?? null;
  const activeTheme = activeService
    ? (serviceThemes[activeService.category] ?? serviceThemes.default)
    : serviceThemes.default;
  const ActiveIcon = activeService ? iconMap[activeService.icon] : null;

  useEffect(() => {
    if (!displayedServices.length) {
      setActiveServiceId('');
      return;
    }

    if (!displayedServices.some((service) => service.id === activeServiceId)) {
      setActiveServiceId(displayedServices[0].id);
    }
  }, [activeServiceId, displayedServices]);

  return (
    <section className="bg-gradient-to-b from-white via-slate-50 to-white py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-600">Our Offerings</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl lg:text-5xl">
            Comprehensive IT Solutions
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Browse the PROBOX service portfolio through a focused service explorer designed for faster comparison and clearer decision-making.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="mb-8"
        >
          <div className="border-b border-slate-200" role="tablist" aria-label="Services">
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {displayedServices.map((service) => {
                const isActive = activeService?.id === service.id;

                return (
                  <button
                    key={service.id}
                    id={`service-tab-${service.id}`}
                    type="button"
                    onClick={() => setActiveServiceId(service.id)}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`service-panel-${service.id}`}
                    className={`relative pb-4 text-left text-sm font-semibold transition-colors duration-200 md:text-base ${
                      isActive ? 'text-slate-950' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {service.title}
                    <span
                      className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-orange-500 transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {activeService && (
          <motion.div
            key={activeService.id}
            id={`service-panel-${activeService.id}`}
            role="tabpanel"
            aria-labelledby={`service-tab-${activeService.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <Card className="overflow-hidden rounded-[2rem] border-slate-200 bg-white shadow-[0_40px_120px_-75px_rgba(15,23,42,0.42)]">
              <div className={`h-1.5 bg-gradient-to-r ${activeTheme.rail}`} />
              <div className="grid lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)]">
                <div className="relative min-h-[22rem] overflow-hidden bg-slate-950 lg:min-h-full">
                  <img
                    key={activeService.id}
                    src={activeService.image}
                    alt={`${activeService.title} overview visual`}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = activeService.fallbackImage ?? '/images/probox-logo.png';
                    }}
                  />
                  <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(37,99,235,0.12),transparent_28%)]" />
                  <div className="absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t from-slate-950/76 via-slate-950/20 to-transparent" />

                  <div className="absolute left-6 right-6 top-6 z-20 flex flex-wrap gap-2 md:left-7 md:right-7 md:top-7">
                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                      {serviceCategoryLookup[activeService.category]?.label ?? activeService.category}
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/20 px-3 py-1 text-[11px] font-medium text-white/80">
                      {activeTheme.signal}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-20 p-6 md:p-7">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/50">
                          Service In Focus
                        </p>
                        <h3 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-white md:text-4xl">
                          {activeService.title}
                        </h3>
                      </div>
                      {ActiveIcon && (
                        <div className={`hidden h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg shadow-black/20 md:flex ${activeTheme.icon}`}>
                          <ActiveIcon size={26} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <CardContent className={`bg-gradient-to-br ${activeTheme.panel} p-6 md:p-7`}>
                  <div className="flex flex-col gap-6">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                        Overview
                      </p>
                      <p className="mt-3 text-sm leading-7 text-slate-700 md:text-base">
                        {activeService.fullDescription}
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-[1.5rem] border border-white/80 bg-white/80 p-4 shadow-sm shadow-slate-200/50">
                        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
                          Capability Areas
                        </p>
                        <p className="mt-2 text-2xl font-semibold text-slate-950">
                          {activeService.features.length}
                        </p>
                      </div>
                      <div className="rounded-[1.5rem] border border-white/80 bg-white/80 p-4 shadow-sm shadow-slate-200/50">
                        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
                          Best Suited For
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-700">
                          {serviceCategoryLookup[activeService.category]?.description ?? 'Tailored technology delivery.'}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                        Core Capabilities
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {activeService.features.map((feature) => (
                          <span
                            key={feature}
                            className={`rounded-full border px-3 py-1.5 text-xs font-medium ${activeTheme.chip}`}
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {activeService.features.slice(0, 4).map((feature) => (
                        <div
                          key={feature}
                          className="rounded-2xl border border-white/80 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm shadow-slate-200/50"
                        >
                          {feature}
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                      <Button asChild className="h-12 flex-1 rounded-xl bg-orange-500 text-white shadow-lg shadow-orange-200/60 hover:bg-orange-600">
                        <Link href={`/services/${activeService.id}`}>
                          Explore This Solution
                          <ArrowRight size={16} className="ml-1" />
                        </Link>
                      </Button>
                      {!showAll && (
                        <Button asChild variant="outline" className="h-12 flex-1 rounded-xl border-slate-300 text-slate-700 hover:border-slate-900 hover:text-slate-900">
                          <Link href="/services">
                            View All Services
                            <ChevronRight size={16} className="ml-1" />
                          </Link>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </section>
  );
}
