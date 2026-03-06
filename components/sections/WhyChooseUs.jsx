'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { whyChooseUs, awards } from '@/data/site-data';
import { Award, CheckCircle2, Globe, Heart, Headphones, Users, Zap } from 'lucide-react';

const iconMap = {
  Award: Award,
  Globe: Globe,
  Heart: Heart,
  Zap: Zap,
  Users: Users,
  Headphones: Headphones
};

const proofDetails = {
  'Award-Winning Excellence': {
    label: 'Recognition',
    metric: '2 Consecutive Years',
    summary: 'Independent recognition helps reinforce long-term credibility with enterprise stakeholders.',
    points: awards.slice(0, 3),
  },
  'Global Reach': {
    label: 'Coverage',
    metric: '810+ Support Locations',
    summary: 'Regional support coverage gives clients a dependable path from local execution to larger rollouts.',
    points: [
      'Pan-India branch presence for direct engagement.',
      'Multi-location support model for distributed operations.',
      'Capacity aligned to enterprise scale requirements.',
    ],
  },
  'CX Innovation': {
    label: 'Approach',
    metric: 'Human-Centered Delivery',
    summary: 'PROBOX positions technology around experience improvement rather than tooling for its own sake.',
    points: [
      'Projects shaped around measurable customer outcomes.',
      'Operational workflows designed for consistency and clarity.',
      'Delivery aligned with business adoption, not just implementation.',
    ],
  },
  'Technology Leadership': {
    label: 'Capability',
    metric: 'AI, Cloud, IIoT, Security',
    summary: 'Cross-domain capability makes it easier to build solutions without handoff-heavy delivery models.',
    points: [
      'Modernization and transformation work under one delivery partner.',
      'Integrated architecture, infrastructure, and security thinking.',
      'Flexible solution design across cloud and operational environments.',
    ],
  },
  'People First': {
    label: 'Engagement',
    metric: 'Hands-On Collaboration',
    summary: 'The delivery posture is consultative, which helps clients move from ambiguity to action faster.',
    points: [
      'Shared planning around business priorities.',
      'Clear communication across stakeholders and phases.',
      'Support that extends beyond project kickoff.',
    ],
  },
  '24/7 Support': {
    label: 'Responsiveness',
    metric: 'Always-On Operations',
    summary: 'Support is positioned as an operational layer, not an afterthought attached to delivery.',
    points: [
      'Designed for business continuity requirements.',
      'Suitable for managed environments and critical workloads.',
      'Escalation-ready model for fast-moving incidents.',
    ],
  },
};

export default function WhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = whyChooseUs[activeIndex] ?? whyChooseUs[0];
  const activeProof = proofDetails[activeItem.title] ?? proofDetails['Award-Winning Excellence'];
  const ActiveIcon = iconMap[activeItem.icon];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-16 items-start">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">We Are PROBOX</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mt-4 mb-6">
              India's Most Trusted Technology Partner
            </h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              The proud recipients of the prestigious "Iconic Brand of the Year 2023 & 2024 Award" - 
              Recognized as The Most Promising Technology, Consulting, and Outsourcing Company which 
              enables global enterprises to make their operations efficient and invest in innovation.
            </p>

            <motion.div
              key={activeItem.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white shadow-2xl shadow-slate-200/70"
            >
              <div className="border-b border-white/10 px-7 py-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-300">
                      {activeProof.label}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold">{activeItem.title}</h3>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
                    {ActiveIcon && <ActiveIcon size={26} className="text-white" />}
                  </div>
                </div>
              </div>

              <div className="grid gap-6 px-7 py-7 md:grid-cols-[0.85fr_1.15fr]">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-white/60">Proof point</p>
                  <p className="mt-2 text-3xl font-bold leading-tight">{activeProof.metric}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{activeProof.summary}</p>
                </div>

                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/45">
                    Why it matters
                  </p>
                  <div className="mt-4 space-y-3">
                    {activeProof.points.map((point) => (
                      <div key={point} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                        <CheckCircle2 className="mt-0.5 text-orange-300" size={18} />
                        <p className="text-sm leading-relaxed text-white/80">{point}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Interactive proof grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {whyChooseUs.map((item, index) => {
              const IconComponent = iconMap[item.icon];
              const isActive = index === activeIndex;

              return (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`group rounded-[1.75rem] border p-6 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-slate-900 bg-slate-900 text-white shadow-xl shadow-slate-200/50'
                      : 'border-slate-200 bg-slate-50 hover:border-orange-200 hover:bg-gradient-to-br hover:from-orange-50 hover:to-blue-50'
                  }`}
                >
                  <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-white/10'
                      : 'bg-white shadow-sm group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-blue-500'
                  }`}>
                    {IconComponent && (
                      <IconComponent
                        size={24}
                        className={`transition-colors duration-300 ${
                          isActive
                            ? 'text-white'
                            : 'text-orange-600 group-hover:text-white'
                        }`}
                      />
                    )}
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className={`mb-2 text-lg font-bold ${isActive ? 'text-white' : 'text-slate-900'}`}>
                        {item.title}
                      </h3>
                      <p className={`text-sm leading-relaxed ${isActive ? 'text-white/75' : 'text-slate-600'}`}>
                        {item.description}
                      </p>
                    </div>
                    <span className={`mt-1 text-xs font-semibold uppercase tracking-[0.18em] ${
                      isActive ? 'text-orange-300' : 'text-slate-400'
                    }`}>
                      {isActive ? 'Active' : 'Explore'}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
