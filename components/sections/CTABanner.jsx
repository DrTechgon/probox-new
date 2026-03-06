'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, BriefcaseBusiness, Mail, Presentation, Workflow } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { companyInfo } from '@/data/site-data';

const engagementPaths = [
  {
    title: 'Book a discovery call',
    description: 'Talk through your priorities with a solution consultant and identify the right starting point.',
    href: '/contact#contact-form',
    icon: Presentation,
  },
  {
    title: 'Review service capabilities',
    description: 'Explore the delivery areas that can support modernization, scale, and operational resilience.',
    href: '/services',
    icon: Workflow,
  },
  {
    title: 'See relevant success stories',
    description: 'Use recent client stories to understand how PROBOX approaches transformation programs in practice.',
    href: '/case-studies',
    icon: BriefcaseBusiness,
  },
];

export default function CTABanner() {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBtLTEgMGExIDEgMCAxIDAgMiAwYTEgMSAwIDEgMCAtMiAwIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-50" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] bg-orange-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-1/2 -left-1/4 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Let's Connect and Drive{' '}
            <span className="bg-gradient-to-r from-orange-400 to-blue-400 bg-clip-text text-transparent">
              CX Innovation
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-white/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto"
          >
            Choose the next step that fits your buying stage. Whether you are still defining the brief or comparing delivery partners, the site should help you move forward quickly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid gap-4 md:grid-cols-3"
          >
            {engagementPaths.map((path) => {
              const Icon = path.icon;

              return (
                <Link
                  key={path.title}
                  href={path.href}
                  className="group rounded-[1.75rem] border border-white/10 bg-white/5 p-6 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-blue-500">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{path.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{path.description}</p>
                  <div className="mt-5 flex items-center text-sm font-medium text-orange-300">
                    Explore
                    <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={16} />
                  </div>
                </Link>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/contact#contact-form">
              <Button size="lg" className="bg-gradient-to-r from-orange-500 to-blue-500 px-8 py-6 text-lg font-medium text-white hover:from-orange-600 hover:to-blue-600">
                Start a Conversation
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <a
              href={`mailto:${companyInfo.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 transition-colors hover:border-white/25 hover:text-white"
            >
              <Mail size={16} />
              {companyInfo.email}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
