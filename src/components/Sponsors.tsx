import React, { useState } from 'react';
import { Briefcase, Download, ArrowRight, CheckCircle2, Shield, Eye, Award, FileText } from 'lucide-react';
import { SPONSORSHIP_OPPORTUNITIES, STUDIO_DETAILS } from '../data/content';

interface SponsorsProps {
  onSelectSponsorSubject: () => void;
}

export const Sponsors: React.FC<SponsorsProps> = ({ onSelectSponsorSubject }) => {
  const [deckRequested, setDeckRequested] = useState(false);

  const handleRequestDeck = () => {
    setDeckRequested(true);
  };

  return (
    <section id="sponsors" className="py-20 lg:py-28 bg-[#0b0f15] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs font-bold tracking-widest text-amber-400 uppercase">
              Brand Partnerships & Advertising
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Sponsor SUDGAMEZ <span className="text-amber-400">& BILLI</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Connect your brand with high-intent mobile players through authentic cultural gaming experiences across Sudan, the regional Horn of Africa, and the global diaspora.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleRequestDeck}
              className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border border-slate-750 text-xs font-semibold transition-colors flex items-center gap-2"
            >
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>Sponsorship Rate Card</span>
            </button>
            <button
              onClick={onSelectSponsorSubject}
              className="px-4 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors flex items-center gap-2 shadow-md shadow-amber-500/20"
            >
              <span>Partner With Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Rate Card Placeholder Notification */}
        {deckRequested && (
          <div className="mb-8 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 flex items-center justify-between gap-4 animate-in fade-in duration-200">
            <div>
              <strong className="text-white block mb-0.5">Rate Card Placeholder</strong>
              [Media Kit & Rate Card PDF: Official rate schedule provided upon direct inquiry to {STUDIO_DETAILS.email}].
            </div>
            <a
              href={`mailto:${STUDIO_DETAILS.email}?subject=Requesting%20Sponsorship%20Rate%20Card&body=Hello%20SUDGAMEZ%20Team,%0A%0AWe%20are%20interested%20in%20receiving%20the%20official%20SUDGAMEZ%20Sponsorship%20Deck%20and%20Rate%20Card.%0A%0ACompany:%0AContact%20Person:`}
              className="px-3 py-1.5 rounded-md bg-amber-400 text-slate-950 font-bold text-xs whitespace-nowrap hover:bg-amber-300 transition-colors"
            >
              Email For Deck
            </a>
          </div>
        )}

        {/* 4 Core Sponsorship Opportunities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-14">
          {SPONSORSHIP_OPPORTUNITIES.map((opp, idx) => (
            <div
              key={opp.id}
              className="bg-[#111722] border border-slate-800 hover:border-amber-500/30 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-colors shadow-lg"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-amber-400 font-bold">
                    Channel 0{idx + 1}
                  </span>
                  <span className="text-slate-400 font-medium">{opp.placement}</span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                  {opp.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {opp.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Key Value Deliverables
                  </div>
                  {opp.benefits.map((b) => (
                    <div key={b} className="text-xs text-slate-300 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Custom activation package
                </span>
                <button
                  onClick={onSelectSponsorSubject}
                  className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 group"
                >
                  <span>Inquire Now</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Why Sponsor With SUDGAMEZ: Trust & Resonance Banner */}
        <div className="bg-[#0e141f] border border-slate-800/90 rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="space-y-2 lg:col-span-1">
              <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                Audience & Integrity
              </div>
              <h3 className="font-display text-2xl font-bold text-white leading-tight">
                Why Brands Choose SUDGAMEZ
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We refuse predatory monetization or forced ad spam, meaning your brand appears in an elevated, positive cultural light.
              </p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-[#111722] border border-slate-800 rounded-xl space-y-1">
                <div className="text-xs font-bold text-white flex items-center gap-1.5 mb-1">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>100% Brand Safe</span>
                </div>
                <p className="text-xs text-slate-400">
                  Wholesome, family-friendly traditional sport recreation without violence or controversial content.
                </p>
              </div>

              <div className="p-4 bg-[#111722] border border-slate-800 rounded-xl space-y-1">
                <div className="text-xs font-bold text-white flex items-center gap-1.5 mb-1">
                  <Eye className="w-4 h-4 text-cyan-400" />
                  <span>High Attention</span>
                </div>
                <p className="text-xs text-slate-400">
                  Physics duel mechanics require concentrated player focus, maximizing visual recall on custom arena banners.
                </p>
              </div>

              <div className="p-4 bg-[#111722] border border-slate-800 rounded-xl space-y-1">
                <div className="text-xs font-bold text-white flex items-center gap-1.5 mb-1">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Cultural Pioneer</span>
                </div>
                <p className="text-xs text-slate-400">
                  Be recognized as a founding supporter of home-grown Sudanese digital technology and game development.
                </p>
              </div>
            </div>
          </div>

          {/* Current Partner Roster Placeholder Notice */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-400 gap-3">
            <div>
              <span className="text-slate-300 font-medium">Founding Partner Roster:</span>
              <span className="ml-2 text-slate-500">
                [Inaugural partner opportunities open · No sponsors invented · Your brand here]
              </span>
            </div>
            <a
              href={`mailto:${STUDIO_DETAILS.email}?subject=Founding%20Partner%20Inquiry`}
              className="text-amber-400 hover:text-amber-300 font-semibold inline-flex items-center gap-1"
            >
              <span>Become a Founding Sponsor</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
