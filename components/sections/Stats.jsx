'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { companyInfo, stats } from '@/data/site-data';
import WorldMap from '@/components/ui/world-map';

const networkViews = [
  {
    id: 'global',
    title: 'Global support view',
    eyebrow: 'Coverage Overview',
    metric: 'Follow-the-sun support',
    summary: 'A broad delivery view for organizations that need continuity across regions, channels, and technology layers.',
    lineColor: '#ffffff',
    strengths: ['Customer experience operations', 'Managed service continuity', 'Cross-market support alignment'],
    dots: [
      { start: { lat: 19.076, lng: 72.8777 }, end: { lat: 51.5074, lng: -0.1278 } },
      { start: { lat: 19.076, lng: 72.8777 }, end: { lat: 1.3521, lng: 103.8198 } },
      { start: { lat: 19.076, lng: 72.8777 }, end: { lat: -23.5505, lng: -46.6333 } },
      { start: { lat: 19.076, lng: 72.8777 }, end: { lat: -1.2921, lng: 36.8219 } },
    ],
  },
  {
    id: 'americas',
    title: 'Americas corridor',
    eyebrow: 'Regional Focus',
    metric: 'North and South America alignment',
    summary: 'Useful for global brands coordinating delivery, service monitoring, and transformation work across the Americas.',
    lineColor: '#f97316',
    strengths: ['Distributed enterprise operations', 'Cloud modernization', 'CX platform support'],
    dots: [
      { start: { lat: 19.076, lng: 72.8777 }, end: { lat: 34.0522, lng: -118.2437 } },
      { start: { lat: 19.076, lng: 72.8777 }, end: { lat: 40.7128, lng: -74.006 } },
      { start: { lat: 19.076, lng: 72.8777 }, end: { lat: -23.5505, lng: -46.6333 } },
    ],
  },
  {
    id: 'emea',
    title: 'EMEA corridor',
    eyebrow: 'Regional Focus',
    metric: 'EMEA business coverage',
    summary: 'A practical support pattern for organizations with teams, customers, or infrastructure spread across Europe, the Middle East, and Africa.',
    lineColor: '#60a5fa',
    strengths: ['Security and compliance readiness', '24/7 service management', 'Operational resilience programs'],
    dots: [
      { start: { lat: 19.076, lng: 72.8777 }, end: { lat: 38.7223, lng: -9.1393 } },
      { start: { lat: 19.076, lng: 72.8777 }, end: { lat: 51.5074, lng: -0.1278 } },
      { start: { lat: 19.076, lng: 72.8777 }, end: { lat: -1.2921, lng: 36.8219 } },
    ],
  },
  {
    id: 'apac',
    title: 'APAC corridor',
    eyebrow: 'Regional Focus',
    metric: 'Asia-Pacific delivery alignment',
    summary: 'Built to support fast-moving environments that require coordination across engineering, infrastructure, and customer-facing operations.',
    lineColor: '#fb923c',
    strengths: ['AI and data initiatives', 'Cloud-native operations', 'High-volume service environments'],
    dots: [
      { start: { lat: 19.076, lng: 72.8777 }, end: { lat: 1.3521, lng: 103.8198 } },
      { start: { lat: 19.076, lng: 72.8777 }, end: { lat: 35.6762, lng: 139.6503 } },
      { start: { lat: 19.076, lng: 72.8777 }, end: { lat: -33.8688, lng: 151.2093 } },
    ],
  },
];

function Counter({ value, suffix, prefix = '', inView }) {
  const [count, setCount] = useState(0);
  const decimalPlaces = Number.isInteger(value) ? 0 : 1;

  useEffect(() => {
    if (!inView) return;

    const duration = 2500;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(decimalPlaces > 0 ? Number(current.toFixed(decimalPlaces)) : Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [decimalPlaces, inView, value]);

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(0) + 'M';
    }
    if (num >= 1000) {
      return num.toLocaleString(undefined, {
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces,
      });
    }
    return decimalPlaces > 0 ? Number(num).toFixed(decimalPlaces) : num;
  };

  return (
    <span className="tabular-nums">
      {prefix}{formatNumber(count)}{suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeViewId, setActiveViewId] = useState(networkViews[0].id);
  const activeView = networkViews.find((view) => view.id === activeViewId) ?? networkViews[0];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-r from-orange-600 via-blue-600 to-orange-600 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBtLTEgMGExIDEgMCAxIDAgMiAwYTEgMSAwIDEgMCAtMiAwIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+')] opacity-30" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-1/2 -left-1/4 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-white/80 text-lg font-medium">
            No matter where you are, we're here to help you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
                <Counter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} inView={isInView} />
              </div>
              <p className="text-white/80 font-medium text-sm md:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* World Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 grid gap-8 lg:grid-cols-[0.95fr_1.35fr]"
        >
          <div className="space-y-4">
            {networkViews.map((view) => {
              const isActive = activeViewId === view.id;

              return (
                <button
                  key={view.id}
                  type="button"
                  onClick={() => setActiveViewId(view.id)}
                  className={`w-full rounded-[1.75rem] border p-5 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-white/30 bg-white/15 shadow-xl shadow-blue-950/20'
                      : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10'
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                    {view.eyebrow}
                  </p>
                  <div className="mt-2 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{view.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">{view.summary}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      isActive ? 'bg-white text-slate-900' : 'bg-white/10 text-white/75'
                    }`}>
                      {isActive ? 'Live' : 'View'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-[2rem] border border-white/15 bg-slate-950/15 p-6 backdrop-blur-sm">
            <motion.div
              key={activeView.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-200">
                    {activeView.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-white md:text-3xl">
                    {activeView.metric}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeView.strengths.map((strength) => (
                    <span key={strength} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                      {strength}
                    </span>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/25 p-4">
                <WorldMap dots={activeView.dots} lineColor={activeView.lineColor} />
              </div>

              <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/55">
                  India Delivery Hubs
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {companyInfo.branches.map((branch) => (
                    <div key={branch.city} className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                      <p className="text-sm font-semibold text-white">{branch.city}</p>
                      <p className="mt-1 text-xs text-white/65">{branch.address}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
