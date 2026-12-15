import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OurGame } from './components/OurGame';
import { About } from './components/About';
import { ComingSoon } from './components/ComingSoon';
import { Sponsors } from './components/Sponsors';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ApkModal } from './components/ApkModal';

export default function App() {
  const [isApkModalOpen, setIsApkModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir="rtl"
        className="min-h-screen bg-[#050a14] text-slate-100 font-body selection:bg-amber-400 selection:text-slate-950 flex flex-col"
      >
        {/* شريط التنقل */}
        <Navbar />

        {/* المحتوى الرئيسي */}
        <main className="flex-1">
          {/* 1. الواجهة الرئيسية */}
          <Hero />

          {/* 2. قسم ألعابنا - لعبة BILLI */}
          <OurGame onOpenApkModal={() => setIsApkModalOpen(true)} />

          {/* 3. قسم عن الاستوديو */}
          <About />

          {/* 4. قسم الألعاب القادمة */}
          <ComingSoon />

          {/* 5. قسم الرعاية والإعلانات */}
          <Sponsors />

          {/* 6. قسم التواصل معنا */}
          <Contact />
        </main>

        {/* 7. تذييل الموقع */}
        <Footer />

        {/* نافذة تحميل لعبة BILLI (Android APK) */}
        <ApkModal
          isOpen={isApkModalOpen}
          onClose={() => setIsApkModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
