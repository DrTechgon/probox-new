'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { caseStudies } from '@/data/site-data';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function CaseStudies({ showAll = false, limit = 3 }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStudy, setSelectedStudy] = useState(null);

  const categories = ['All', ...new Set(caseStudies.map((study) => study.category))];
  const filteredStudies = selectedCategory === 'All'
    ? caseStudies
    : caseStudies.filter((study) => study.category === selectedCategory);
  const displayedStudies = showAll ? filteredStudies : filteredStudies.slice(0, limit);

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">Our Milestone</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mt-4 mb-6">
            Success Stories That Inspire
          </h2>
          <p className="text-slate-600 text-lg">
            Explore how we've helped businesses across industries achieve their
            digital transformation goals.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="mb-10 flex flex-wrap justify-center gap-3"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'border-slate-900 bg-slate-900 text-white shadow-lg shadow-slate-900/10'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-orange-200 hover:text-orange-600'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Case Studies Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {displayedStudies.map((study, index) => (
              <motion.div
                key={study.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedStudy(study)}
                  className="block w-full text-left"
                >
                  <Card className="group h-full overflow-hidden border-slate-200 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={study.image}
                        alt={study.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
                      <Badge className="absolute top-4 left-4 bg-white/90 text-slate-900 hover:bg-white">
                        {study.category}
                      </Badge>
                      {study.featured && (
                        <Badge className="absolute top-4 right-4 bg-orange-500 text-white">
                          Featured
                        </Badge>
                      )}
                    </div>

                    <CardContent className="p-6">
                      <p className="mb-2 text-sm font-medium text-orange-600">{study.client}</p>
                      <h3 className="mb-3 text-xl font-bold text-slate-900 transition-colors group-hover:text-orange-600">
                        {study.title}
                      </h3>
                      <p className="mb-5 line-clamp-2 text-sm text-slate-600">
                        {study.description}
                      </p>

                      {/* Results */}
                      <div className="mb-5 space-y-2">
                        {study.results.slice(0, 2).map((result, idx) => (
                          <div key={idx} className="flex items-center text-sm text-slate-700">
                            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-orange-500" />
                            {result}
                          </div>
                        ))}
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                        {study.technologies.slice(0, 3).map((tech) => (
                          <span key={tech} className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-600">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex items-center text-sm font-medium text-slate-900">
                        Open Snapshot
                        <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
                      </div>
                    </CardContent>
                  </Card>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Button */}
        {!showAll && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/case-studies">
              <Button size="lg" className="bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600">
                View All Success Stories
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </motion.div>
        )}
      </div>

      <Dialog open={Boolean(selectedStudy)} onOpenChange={(open) => !open && setSelectedStudy(null)}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto border-0 bg-white p-0 sm:rounded-[2rem]">
          {selectedStudy && (
            <div className="overflow-hidden rounded-[2rem]">
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={selectedStudy.image}
                  alt={selectedStudy.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 70vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <Badge className="bg-white/90 text-slate-900 hover:bg-white">{selectedStudy.category}</Badge>
                    {selectedStudy.featured && (
                      <Badge className="bg-orange-500 text-white">Featured</Badge>
                    )}
                  </div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-300">
                    {selectedStudy.client}
                  </p>
                  <h3 className="mt-2 text-3xl font-bold text-white">
                    {selectedStudy.title}
                  </h3>
                </div>
              </div>

              <div className="p-8">
                <DialogHeader className="text-left">
                  <DialogTitle className="text-2xl text-slate-900">Project Snapshot</DialogTitle>
                  <DialogDescription className="mt-2 text-base leading-relaxed text-slate-600">
                    {selectedStudy.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Outcomes Delivered
                    </p>
                    <div className="mt-4 space-y-3">
                      {selectedStudy.results.map((result) => (
                        <div key={result} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                          <CheckCircle2 className="mt-0.5 text-orange-500" size={18} />
                          <span className="text-sm font-medium text-slate-700">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="rounded-[1.75rem] border border-slate-200 p-6">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                        Technology Stack
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {selectedStudy.technologies.map((tech) => (
                          <span key={tech} className="rounded-full bg-orange-50 px-3 py-1 text-sm font-medium text-orange-700">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-[1.75rem] border border-slate-200 p-6">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                        Engagement Focus
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-slate-600">
                        This engagement combined delivery execution with operational improvement, giving the client a clearer route from implementation to measurable business value.
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <Link href="/contact#contact-form" className="flex-1">
                        <Button className="w-full bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600">
                          Discuss a Similar Project
                        </Button>
                      </Link>
                      <Link href="/case-studies" className="flex-1">
                        <Button variant="outline" className="w-full border-slate-300 text-slate-700 hover:border-slate-900 hover:text-slate-900">
                          Browse More Work
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
