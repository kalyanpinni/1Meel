import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { AudienceProvider } from '@/context/AudienceContext';
import { HomePage } from '@/pages/HomePage';
import { CorePage } from '@/pages/CorePage';
import { ApproachPage } from '@/pages/ApproachPage';
import { FaqsPage } from '@/pages/FaqsPage';
import { OurStoryPage } from '@/pages/OurStoryPage';
import { ContactPage } from '@/pages/ContactPage';
import { ProfessionalsOverviewPage } from '@/pages/professionals/OverviewPage';
import { FormulationPage } from '@/pages/professionals/FormulationPage';
import { RationalePage } from '@/pages/professionals/RationalePage';
import { EvidencePage } from '@/pages/professionals/EvidencePage';
import { ClinicalConsiderationsPage } from '@/pages/professionals/ClinicalConsiderationsPage';
import { KnowledgeCenterPage } from '@/pages/professionals/KnowledgeCenterPage';

function App() {
  return (
    <BrowserRouter>
      <AudienceProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/core" element={<CorePage />} />
            <Route path="/approach" element={<ApproachPage />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/our-story" element={<OurStoryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/professionals" element={<ProfessionalsOverviewPage />} />
            <Route path="/professionals/formulation" element={<FormulationPage />} />
            <Route path="/professionals/rationale" element={<RationalePage />} />
            <Route path="/professionals/evidence" element={<EvidencePage />} />
            <Route
              path="/professionals/clinical-considerations"
              element={<ClinicalConsiderationsPage />}
            />
            <Route path="/professionals/knowledge-center" element={<KnowledgeCenterPage />} />

            <Route path="/core-recovery" element={<Navigate to="/core" replace />} />
            <Route path="/about" element={<Navigate to="/our-story" replace />} />
            <Route
              path="/quality"
              element={<Navigate to="/professionals/formulation#quality" replace />}
            />
            <Route
              path="/professionals/specifications"
              element={<Navigate to="/professionals/formulation" replace />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AudienceProvider>
    </BrowserRouter>
  );
}

export default App;
