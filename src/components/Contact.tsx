import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, QrCode } from 'lucide-react';
import { mockContactInfo, mockSocialLinks } from '../data/mock';

export function Contact() {
  const consultationQrUrl = `http://files.bitqai.com/website/wechat-qrcode.jpg`;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const apiUrl = (import.meta as any).env.VITE_API_URL || 'http://localhost:3001';

      const response = await fetch(`${apiUrl}/api/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '邮件发送失败，请稍后重试。');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      console.error('Form submission error:', error);

      let errorMessage = '发送失败，请稍后重试或直接联系我们。';

      if (error instanceof Error) {
        errorMessage = error.message;
      }

      setSubmitStatus('error');
      setErrorMessage(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white text-gray-900 relative overflow-hidden">
      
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
            <h2 className="text-2xl md:text-4xl font-display font-bold tracking-tight mb-3">让每个灵感成为现实</h2>
            <p className="text-gray-500 text-lg mb-12 font-light max-w-md">
              为您提供专业支持与解决方案，助力每一个想法落地生根
            </p>
            
            <div className="flex flex-col gap-8">
              <button
                type="button"
                onClick={() => { window.location.href = `mailto:${mockContactInfo.email}`; }}
                className="w-full text-left flex items-center gap-6 group cursor-pointer"
                aria-label={`发送邮件到 ${mockContactInfo.email}`}
              >
                <div className="w-14 h-14 rounded-full bg-primary-50 flex items-center justify-center group-hover:bg-primary-500 transition-colors shadow-sm">
                  <Mail className="w-6 h-6 text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-2">邮箱联系</div>
                  <div className="text-xl font-medium text-gray-800">{mockContactInfo.email}</div>
                </div>
              </button>
              
              <button
                type="button"
                onClick={() => { window.location.href = `tel:${mockContactInfo.phone}`; }}
                className="w-full text-left flex items-center gap-6 group cursor-pointer"
                aria-label={`拨打电话 ${mockContactInfo.phone}`}
              >
                <div className="w-14 h-14 rounded-full bg-primary-50 flex items-center justify-center group-hover:bg-primary-500 transition-colors shadow-sm">
                  <Phone className="w-6 h-6 text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-2">电话联系</div>
                  <div className="text-xl font-medium text-gray-800">{mockContactInfo.phone}</div>
                </div>
              </button>

              <div className="group rounded-xl border border-gray-100 bg-white px-4 py-3.5 transition-colors hover:border-primary-200">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-2 text-[16px] font-semibold uppercase tracking-[0.14em] text-gray-500">
                      <QrCode className="w-5.5 h-5.5 text-primary-500" />
                      扫码咨询
                    </div>
                    <div className="mt-1 text-sm text-gray-500">添加微信快速沟通需求</div>
                  </div>
                  <div className="shrink-0 rounded-lg border border-gray-200 bg-white p-1.5 shadow-sm">
                    <img src={consultationQrUrl} alt="扫码咨询二维码" className="w-[72px] h-[72px] object-contain rounded" />
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="pt-8 border-t border-gray-100">
                <div className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-6">关注我们</div>
                <div className="flex flex-wrap items-center gap-4">
                  {mockSocialLinks.map((social) => (
                    <div key={social.id} className="relative group/qr">
                      <a 
                        href={social.url} 
                        className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 transition-all shadow-sm border border-gray-100 hover:text-white group-hover/qr:-translate-y-1"
                        style={{ '--hover-color': social.hoverColor } as React.CSSProperties}
                        title={social.name}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = social.hoverColor}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ''}
                        dangerouslySetInnerHTML={{ __html: social.icon }}
                      />
                      <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2 py-1 rounded-md bg-gray-900 text-white text-xs whitespace-nowrap opacity-0 pointer-events-none group-hover/qr:opacity-100 transition-opacity">
                        {social.name}
                      </div>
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
            <form onSubmit={handleSubmit} className="bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-12 rounded-[2rem] flex flex-col gap-6 relative z-10">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-600">姓名</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-light placeholder:text-gray-400" placeholder="张三" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-600">工作邮箱</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-light placeholder:text-gray-400" placeholder="zhang@company.com" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-sm font-medium text-gray-600">联系电话</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-light placeholder:text-gray-400" placeholder="请输入您的联系电话" />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-sm font-medium text-gray-600">主题</label>
                <select id="subject" name="subject" value={formData.subject} onChange={handleInputChange} className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-light appearance-none">
                  <option value="">选择咨询类型</option>
                  <option value="software">定制软件与网站开发</option>
                  <option value="cloud">网站运维与bug修复</option>
                  <option value="general">一般咨询</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-600">消息</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleInputChange} rows={4} className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-light resize-none placeholder:text-gray-400" placeholder="告诉我们您的需求与想法..."></textarea>
              </div>

              <button type="submit" disabled={isSubmitting} className="mt-4 px-8 py-4 bg-primary-500 hover:bg-primary-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-primary-500/20">
                {isSubmitting ? '发送中...' : '提交咨询'}
              </button>

              {submitStatus === 'success' && (
                <p className="text-green-600 text-sm text-center">邮件发送成功！我们会尽快回复您。</p>
              )}
              {submitStatus === 'error' && (
                <p className="text-red-600 text-sm text-center">{errorMessage}</p>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
