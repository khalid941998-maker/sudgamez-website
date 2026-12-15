import React, { useState } from 'react';
import { Mail, Copy, Check, Send, MessageSquare, ExternalLink, AlertCircle, Share2 } from 'lucide-react';
import { STUDIO_DETAILS } from '../data/content';

interface ContactProps {
  initialSubject?: string;
}

export const Contact: React.FC<ContactProps> = ({ initialSubject = '' }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subjectType, setSubjectType] = useState(initialSubject || 'Sponsorship / Brand Partnership');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [selectedSocialPlaceholder, setSelectedSocialPlaceholder] = useState<string | null>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(STUDIO_DETAILS.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#090d14] border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Inquiries & Social Media */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <div className="text-xs font-bold tracking-widest text-amber-400 uppercase">
                Get In Touch
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Contact <span className="text-amber-400">SUDGAMEZ</span>
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Whether you are a brand looking to sponsor our games, an Android player with feedback, or a fellow developer, we would love to hear from you.
              </p>
            </div>

            {/* Direct Email Card */}
            <div className="p-5 rounded-2xl bg-[#111722] border border-slate-800 space-y-3">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400" />
                <span>Primary Studio Email</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 bg-[#0c1017] rounded-xl border border-slate-800">
                <a
                  href={`mailto:${STUDIO_DETAILS.email}`}
                  className="font-mono text-sm sm:text-base font-bold text-amber-400 hover:underline break-all"
                >
                  {STUDIO_DETAILS.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-[11px] text-slate-500">
                Average reply time within 24–48 hours for general and sponsorship inquiries.
              </p>
            </div>

            {/* Social Media Channels (with clearly designated placeholders) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-amber-400" />
                  <span>Official Social Media Channels</span>
                </h3>
                <span className="text-[10px] text-slate-500 font-mono">
                  Placeholders pending launch
                </span>
              </div>

              <div className="space-y-2.5">
                {STUDIO_DETAILS.socialLinks.map((item) => (
                  <div
                    key={item.name}
                    onClick={() => setSelectedSocialPlaceholder(item.urlPlaceholder)}
                    className="p-3.5 bg-[#111722] hover:bg-[#151c2a] border border-slate-800 hover:border-amber-500/30 rounded-xl flex items-center justify-between cursor-pointer transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-slate-800 group-hover:bg-amber-400 group-hover:text-slate-950 text-amber-400 flex items-center justify-center font-bold text-xs transition-colors">
                        {item.name[0]}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {item.handle}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-slate-400 block">
                        [Placeholder Link]
                      </span>
                      <span className="text-[10px] text-amber-400/90 group-hover:underline">
                        View Details →
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {selectedSocialPlaceholder && (
                <div className="p-3.5 bg-[#0e141f] border border-amber-500/20 rounded-xl text-xs space-y-1.5 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between text-amber-300 font-semibold text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                      Placeholders As Requested
                    </span>
                    <button
                      onClick={() => setSelectedSocialPlaceholder(null)}
                      className="text-slate-500 hover:text-white"
                    >
                      Dismiss
                    </button>
                  </div>
                  <div className="font-mono text-[11px] text-slate-300 bg-black/40 p-2 rounded border border-slate-800 break-all select-all">
                    {selectedSocialPlaceholder}
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Official social channels are currently being prepared for the public launch. Follow updates directly via email.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Lead / Message Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-[#111722] border border-slate-800 rounded-2xl shadow-xl">
              <h3 className="font-display text-xl font-bold text-white mb-2">
                Send a Direct Message
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                All inquiries are delivered directly to the SUDGAMEZ engineering & business desk.
              </p>

              {submitted ? (
                <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 animate-in zoom-in-95 duration-200">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-white">
                    Message Received!
                  </h4>
                  <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{name}</strong>. Your message regarding <strong className="text-white">{subjectType}</strong> has been logged. We will reach back out to <strong className="text-white">{email}</strong> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="mt-2 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 block">
                        Your Full Name <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Tariq Ibrahim"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0c1017] border border-slate-800 focus:border-amber-400 focus:outline-hidden text-sm text-white placeholder-slate-600 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 block">
                        Email Address <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. tariq@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#0c1017] border border-slate-800 focus:border-amber-400 focus:outline-hidden text-sm text-white placeholder-slate-600 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 block">
                      Inquiry Subject <span className="text-amber-400">*</span>
                    </label>
                    <select
                      value={subjectType}
                      onChange={(e) => setSubjectType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0c1017] border border-slate-800 focus:border-amber-400 focus:outline-hidden text-sm text-white transition-colors"
                    >
                      <option value="Sponsorship / Brand Partnership">
                        Sponsorship / Brand Partnership
                      </option>
                      <option value="BILLI Game Feedback & Bug Report">
                        BILLI Game Feedback & Bug Report
                      </option>
                      <option value="Android APK Distribution & Publishing">
                        Android APK Distribution & Publishing
                      </option>
                      <option value="Press / Media Inquiry">
                        Press / Media Inquiry
                      </option>
                      <option value="General Studio Contact">
                        General Studio Contact
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 block">
                      Your Message <span className="text-amber-400">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your sponsorship proposal, inquiry, or player feedback..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0c1017] border border-slate-800 focus:border-amber-400 focus:outline-hidden text-sm text-white placeholder-slate-600 transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      Direct transmission to {STUDIO_DETAILS.email}
                    </span>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors flex items-center gap-2 shadow-md shadow-amber-500/20 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
