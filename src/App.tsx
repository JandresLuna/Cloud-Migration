import { useState, useEffect } from 'react';
import { Section } from './components/Section';
import { Hero } from './sections/Hero';
import { Intro } from './sections/Intro';
import { LegacyVsCloud } from './sections/LegacyVsCloud';
import { SevenRs } from './sections/SevenRs';
import { DecisionFramework } from './sections/DecisionFramework';
import { BusinessValue } from './sections/BusinessValue';
import { AppModernization } from './sections/AppModernization';
import { ReplatformVsRefactor } from './sections/ReplatformVsRefactor';
import { Roadmap } from './sections/Roadmap';
import { FoundationVsQuickWins } from './sections/FoundationVsQuickWins';
import { RiskMatrix } from './sections/RiskMatrix';
import { DataMigration } from './sections/DataMigration';
import { TechStack } from './sections/TechStack';
import { CaseStudies } from './sections/CaseStudies';
import { NinetyDayPlan } from './sections/NinetyDayPlan';
import { InteractiveActivity } from './sections/InteractiveActivity';
import { Conclusion, Footer } from './sections/Final';

const HOME_PATH = '/';
const ACTIVITY_PATH = '/activity';

const NAV_ITEMS = [
  { id: 'hero', label: '01. Portada Estratégica' },
  { id: 'vision', label: '02. Estrategia Cloud-Native' },
  { id: 'legacy', label: '03. Análisis de Legado' },
  { id: '7rs', label: '04. Las 7R de AWS' },
  { id: 'framework', label: '05. Decision Matrix' },
  { id: 'value', label: '06. Business Case' },
  { id: 'modernization', label: '07. Modernización' },
  { id: 'replatform', label: '08. Replatform vs Refactor' },
  { id: 'roadmap', label: '09. Journey Map' },
  { id: 'foundation', label: '10. Foundation wins' },
  { id: 'risks', label: '11. Mitigación' },
  { id: 'data', label: '12. Data Migration' },
  { id: 'tech', label: '13. Toolkit' },
  { id: 'cases', label: '14. Casos Reales' },
  { id: 'plan', label: '15. Plan 90 Días' },
  { id: 'final', label: '16. Conclusión' },
];

function normalizePath(path: string) {
  return path.replace(/\/+$|^\s+|\s+$/g, '') || HOME_PATH;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('hero');
  const [activityUnlocked, setActivityUnlocked] = useState(false);
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname));
  const isActivityPage = pathname === ACTIVITY_PATH;

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setPathname(normalizePath(window.location.pathname));
  };

  const handleJumpToActivity = () => {
    navigateTo(ACTIVITY_PATH);
  };

  const handleReturnHome = () => {
    navigateTo(HOME_PATH);
  };

  useEffect(() => {
    const onPopState = () => setPathname(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (isActivityPage) return;

    const mainContainer = document.getElementById('scroll-main');
    if (!mainContainer) return;

    const handleScroll = () => {
      const scrollPosition = mainContainer.scrollTop + 300;
      for (const item of NAV_ITEMS) {
        const section = document.getElementById(item.id);
        if (section && scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
          setActiveTab(item.id);
        }
      }

      const reachedBottom = mainContainer.scrollTop + mainContainer.clientHeight >= mainContainer.scrollHeight - 20;
      if (reachedBottom) {
        setActivityUnlocked(true);
      }
    };

    mainContainer.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => mainContainer.removeEventListener('scroll', handleScroll);
  }, [isActivityPage]);

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden border border-slate-200">
      {/* Academic Header */}
      <header className="h-20 shrink-0 border-b border-slate-200 bg-white/80 backdrop-blur-md px-10 flex items-center justify-between z-50">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold">UAC</div>
          <div>
            <h2 className="text-xs font-mono tracking-widest text-slate-400 uppercase">Arquitectura Empresarial</h2>
            <h3 className="text-sm font-semibold text-slate-800">Modernización & Cloud</h3>
          </div>
        </div>
        <div className="hidden md:flex gap-6 items-center">
          <div className="text-right">
            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-tighter">Presentado por:</p>
            <p className="text-xs font-medium">Andrés Jaimes | Cristian Brito</p>
          </div>
          {!isActivityPage ? (
            <button
              type="button"
              onClick={handleJumpToActivity}
              disabled={!activityUnlocked}
              className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition-all ${activityUnlocked ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 animate-pulse hover:bg-blue-500' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
            >
              Ir a la actividad
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReturnHome}
              className="inline-flex items-center rounded-full px-4 py-2 bg-slate-900 text-white text-sm font-semibold transition hover:bg-slate-800"
            >
              Volver a la exposición
            </button>
          )}
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {!isActivityPage && (
          <aside className="w-64 shrink-0 bg-white border-r border-slate-200 p-6 flex flex-col justify-between hidden lg:flex">
            <nav className="space-y-1 overflow-y-auto pr-2 custom-scrollbar">
              <p className="text-[10px] font-bold text-blue-600 uppercase mb-3 tracking-widest">Mapa de Exposición</p>
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className={`text-xs py-2 px-3 text-left transition-all rounded-md border-l-4 ${
                      activeTab === item.id 
                      ? 'bg-blue-50 text-blue-700 border-blue-600 font-semibold' 
                      : 'text-slate-400 border-transparent hover:text-slate-600'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </nav>
          </aside>
        )}

        {/* Main Presentation Stage */}
        <main id="scroll-main" className="flex-1 relative bg-[#F0F4F8] overflow-y-auto scroll-smooth">
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-2/3 h-[500px] overflow-hidden opacity-20 pointer-events-none z-0">
            <svg viewBox="0 0 400 400" className="w-full h-full text-blue-400">
              <circle cx="350" cy="50" r="150" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="350" cy="50" r="200" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="350" cy="50" r="250" fill="none" stroke="currentColor" strokeWidth="0.2" />
            </svg>
          </div>

          <div className="fixed inset-0 frosted-lattice pointer-events-none z-0" />

          {!isActivityPage && (
            <>
              {/* Floating Slide Counter */}
              <div className="fixed bottom-10 right-10 z-[100] bg-slate-900/90 text-white px-5 py-2 rounded-full font-mono text-[10px] tracking-[0.3em] backdrop-blur-md border border-white/10 shadow-2xl flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                SLIDE {NAV_ITEMS.findIndex(i => i.id === activeTab) + 1} / {NAV_ITEMS.length}
              </div>

              {/* Top Progress Bar */}
              <div className="fixed top-20 left-0 h-1 bg-blue-600 transition-all duration-500 z-[60]" style={{ width: `${((NAV_ITEMS.findIndex(i => i.id === activeTab) + 1) / NAV_ITEMS.length) * 100}%` }}></div>
            </>
          )}

          {/* Sections */}
          <div className="relative z-10">
            {isActivityPage ? (
              <Section id="activity" className="min-h-screen">
                <InteractiveActivity />
              </Section>
            ) : (
              <>
                <Section id="hero" className="min-h-[calc(100vh-128px)]">
                  <Hero />
                </Section>

                <Section id="vision" className="min-h-screen">
                  <Intro />
                </Section>

                <Section id="legacy" className="min-h-screen">
                  <LegacyVsCloud />
                </Section>

                <Section id="7rs" className="min-h-screen">
                  <SevenRs />
                </Section>

                <Section id="framework" className="min-h-screen">
                  <DecisionFramework />
                </Section>

                <Section id="value" className="min-h-screen">
                  <BusinessValue />
                </Section>

                <Section id="modernization" className="min-h-screen">
                  <AppModernization />
                </Section>

                <Section id="replatform" className="min-h-screen">
                  <ReplatformVsRefactor />
                </Section>

                <Section id="roadmap" className="min-h-screen">
                  <Roadmap />
                </Section>

                <Section id="foundation" className="min-h-screen">
                  <FoundationVsQuickWins />
                </Section>

                <Section id="risks" className="min-h-screen">
                  <RiskMatrix />
                </Section>

                <Section id="data" className="min-h-screen">
                  <DataMigration />
                </Section>

                <Section id="tech" className="min-h-screen">
                  <TechStack />
                </Section>

                <Section id="cases" className="min-h-screen">
                  <CaseStudies />
                </Section>

                <Section id="plan" className="min-h-screen">
                  <NinetyDayPlan />
                </Section>

                <Section id="final" className="min-h-screen">
                  <Conclusion />
                </Section>

                <footer className="px-6 md:px-20 mb-10">
                  <Footer />
                </footer>
              </>
            )}
          </div>
        </main>
      </div>

      {/* Footer Bar */}
      <footer className="h-12 shrink-0 bg-white border-t border-slate-200 px-10 flex items-center justify-between text-[10px] font-mono text-slate-400 uppercase z-50">
        <div className="flex gap-8">
          <span>Status: En Vivo</span>
        </div>
        <div className="flex gap-8">
          <span>© 2026 Departamento de Ingeniería de Sistemas</span>
        </div>
      </footer>
    </div>
  );
}
