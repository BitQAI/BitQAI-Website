import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, QrCode } from 'lucide-react';
import { mockContactInfo, mockSocialLinks } from '../data/mock';

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-white text-gray-900 relative overflow-hidden">
      
      {/* Decorative large logo background */}
      <div className="absolute -right-20 top-20 text-[30rem] font-bold text-gray-50 select-none pointer-events-none font-display tracking-tighter leading-none">
        S
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-6">Let's build the future together.</h2>
            <p className="text-gray-500 text-lg mb-12 font-light max-w-md">
              Whether you are an enterprise looking to scale, or a partner aiming for global reach, our team is ready to assist.
            </p>
            
            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-primary-50 flex items-center justify-center group-hover:bg-primary-500 transition-colors shadow-sm">
                  <Mail className="w-6 h-6 text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-1">Email Us</div>
                  <div className="text-xl font-medium text-gray-800">{mockContactInfo.email}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-primary-50 flex items-center justify-center group-hover:bg-primary-500 transition-colors shadow-sm">
                  <Phone className="w-6 h-6 text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-1">Call Us</div>
                  <div className="text-xl font-medium text-gray-800">{mockContactInfo.phone}</div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="pt-8 border-t border-gray-100">
                <div className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-6">Follow Us</div>
                <div className="flex flex-wrap items-center gap-4">
                  {mockSocialLinks.map((social) => (
                    <div key={social.id} className="relative group/qr">
                      <a 
                        href={social.url} 
                        className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 transition-all shadow-sm border border-gray-100 hover:text-white group-hover/qr:-translate-y-1"
                        style={{ '--hover-color': social.hoverColor } as React.CSSProperties}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = social.hoverColor}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ''}
                        dangerouslySetInnerHTML={{ __html: social.icon }}
                      />
                      {social.qrCodeUrl && (
                        <div className="absolute left-1/2 -ml-24 bottom-full mb-3 w-48 bg-white shadow-xl rounded-xl p-3 opacity-0 pointer-events-none group-hover/qr:opacity-100 transition-all z-10 translate-y-2 group-hover/qr:translate-y-0">
                          <div className="w-full aspect-square bg-gray-50 border border-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden p-1">
                            <img src={social.qrCodeUrl} alt={social.name} className="w-full h-full object-contain" />
                          </div>
                          <p className="text-center text-xs text-gray-500 font-medium">{social.name}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-12 rounded-[2rem] flex flex-col gap-6 relative z-10">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-600">Full Name</label>
                  <input type="text" id="name" className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-light placeholder:text-gray-400" placeholder="John Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-600">Work Email</label>
                  <input type="email" id="email" className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-light placeholder:text-gray-400" placeholder="john@company.com" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-sm font-medium text-gray-600">Subject</label>
                <select id="subject" className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-light appearance-none">
                  <option value="">Select an inquiry type</option>
                  <option value="software">Custom Software & Web Development</option>
                  <option value="cloud">Cloud Architecture & Migration</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-600">Message</label>
                <textarea id="message" rows={4} className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-light resize-none placeholder:text-gray-400" placeholder="Tell us about your challenges..."></textarea>
              </div>

              <button type="button" className="mt-4 px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-primary-500/20">
                Submit Inquiry
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
