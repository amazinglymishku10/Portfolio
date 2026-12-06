import AiChatWidget from './components/AiChatWidget';
import { useCallback, useEffect, useRef, useState } from 'react';
import { profile } from './data/profile';
import { LivingBackground } from './components/LivingBackground';
import { ScrollProgress } from './components/ScrollProgress';
import { SideRails } from './components/SideRails';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Certificates } from './components/Certificates';
import { CtaBand } from './components/CtaBand';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { PdfModal } from './components/PdfModal';
import { CommandPalette } from './components/CommandPalette';

export default function App() {
  const [toast, setToast] = useState({ visible: false, message: '' });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [pdfModal, setPdfModal] = useState({
    isOpen: false,
    title: '',
    pdfUrl: '',
    downloadName: '',
  });
  const timerRef = useRef(null);

  const showToast = useCallback((message) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setToast({ visible: true, message });
    timerRef.current = setTimeout(() => {
      setToast({ visible: false, message: '' });
    }, 2800);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const email = profile.contact.email;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    showToast(`Copied ${email} to clipboard`);
  }, [showToast]);

  const handleOpenResume = useCallback(() => {
    setPdfModal({
      isOpen: true,
      title: `${profile.name} — Resume`,
      pdfUrl: profile.contact.resumeUrl,
      downloadName: profile.contact.resumeFileName,
    });
  }, []);

  const handleOpenCertPdf = useCallback((cert) => {
    setPdfModal({
      isOpen: true,
      title: cert.title,
      pdfUrl: cert.pdf,
      downloadName: cert.pdf.split('/').pop() || 'certificate.pdf',
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };

    const onVisibility = () => {
      document.body.classList.toggle('tab-hidden', document.hidden);
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('visibilitychange', onVisibility);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="relative isolate min-h-screen bg-obsidian text-zinc-100 flex flex-col">
      <LivingBackground />
      <ScrollProgress />
      <SideRails />
      <CustomCursor />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onOpenPalette={() => setPaletteOpen(true)} />
        <main className="flex-1">
          <Hero onViewResume={handleOpenResume} />
          <Ticker />
          <About />
          <Projects />
          <Skills />
          <Ticker reverse />
          <Experience />
          <Certificates onOpenPdf={handleOpenCertPdf} />
          <CtaBand />
          <Contact onCopyEmail={handleCopyEmail} onViewResume={handleOpenResume} />
        </main>
        <Footer />
      </div>

      <PdfModal
        isOpen={pdfModal.isOpen}
        onClose={() => setPdfModal((prev) => ({ ...prev, isOpen: false }))}
        title={pdfModal.title}
        pdfUrl={pdfModal.pdfUrl}
        downloadName={pdfModal.downloadName}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onCopyEmail={handleCopyEmail}
        onViewResume={handleOpenResume}
      />

      <Toast visible={toast.visible} message={toast.message} />
      <AiChatWidget />
    </div>
  );
}
