'use client';

import Link from 'next/link';
import Image from 'next/image';
import { companyInfo, navigation, services } from '@/data/site-data';
import { Mail, MapPin, Linkedin, Twitter, Facebook, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyInfo.address)}`;

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="relative h-12 w-40 bg-white rounded-lg p-2">
                <Image
                  src={companyInfo.logo}
                  alt={companyInfo.name}
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              {companyInfo.description}
            </p>
            <div className="flex space-x-4">
              <a href={companyInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 transition-all hover:-translate-y-0.5 hover:bg-orange-600">
                <Linkedin size={18} />
              </a>
              <a href={companyInfo.social.twitter} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 transition-all hover:-translate-y-0.5 hover:bg-blue-400">
                <Twitter size={18} />
              </a>
              <a href={companyInfo.social.facebook} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 transition-all hover:-translate-y-0.5 hover:bg-blue-700">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-slate-400 hover:text-white transition-colors flex items-center group">
                    <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.id}`} className="text-slate-400 hover:text-white transition-colors flex items-center group">
                    <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-orange-400 mt-0.5" />
                <a href={`mailto:${companyInfo.email}`} className="text-sm text-slate-400 transition-colors hover:text-white">
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-orange-400 mt-0.5 flex-shrink-0" />
                <a href={mapHref} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 transition-colors hover:text-white">
                  {companyInfo.address}
                </a>
              </li>
            </ul>
            <div className="rounded-[1.5rem] border border-slate-800 bg-slate-800/60 p-5">
              <h5 className="text-sm font-medium text-white">Start a focused conversation</h5>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Use the contact form for project requirements, discovery calls, or service-specific questions.
              </p>
              <div className="mt-4 flex flex-col gap-3">
                <Link href="/contact#contact-form">
                  <Button className="w-full bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600">
                    Contact the Team
                    <ArrowRight size={16} className="ml-2" />
                  </Button>
                </Link>
                <Link href="/case-studies" className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
                  Review recent success stories
                </Link>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-800">
              <h5 className="text-sm font-medium text-white">India Offices</h5>
              <div className="mt-3 flex flex-wrap gap-2">
                {companyInfo.branches.map((branch) => (
                  <span key={branch.city} className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-400">
                    {branch.city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} {companyInfo.fullName}. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-slate-500">
              <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
