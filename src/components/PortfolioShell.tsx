"use client";

import React, { useCallback, useRef, useState } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { VpsEcosystemSection } from "./VpsEcosystemSection";
import { CaseStudiesSection } from "./CaseStudiesSection";
import { SkillsMatrixSection } from "./SkillsMatrixSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { Toast } from "./Toast";

export function PortfolioShell() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleNotify = useCallback((message: string) => {
    setToastMessage(message);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="main-content">
        <Hero />
        <VpsEcosystemSection onNotify={handleNotify} />
        <CaseStudiesSection />
        <SkillsMatrixSection />
        <ContactSection onNotify={handleNotify} />
      </main>
      <Footer />
      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
