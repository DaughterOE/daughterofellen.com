import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import RouteMetadata from "@/components/RouteMetadata";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Index from "./pages/Index";
import { WhatWeDo, OurApproach, GetSupport, Learn, ProgramPage, EducationTechnology, AnnualReports } from "./pages/InstitutionalPages";
import Impact from "./pages/Impact";
import About from "./pages/About";
import Mission from "./pages/Mission";
import Vision from "./pages/Vision";
import Pillars from "./pages/Pillars";
import Conference from "./pages/Conference";
import Projects from "./pages/Projects";
import Events, { PastEvents, EventDetail, EventReports } from "./pages/Events";
import RedirectConference from "./pages/RedirectConference";
import AbujaDeclaration from "./pages/AbujaDeclaration";
import WhoShouldAttend from "./pages/WhoShouldAttend";
import Founder from "./pages/Founder";
import GetInvolved from "./pages/GetInvolved";
import AccessFund from "./pages/AccessFund";
import Partner from "./pages/Partner";
import Donate from "./pages/Donate";
import Tanaa from "./pages/Tanaa";
import Community from "./pages/Community";
import Contact from "./pages/Contact";
import Tende from "./pages/Tende";
import JoinTende from "./pages/JoinTende";
import Media from "./pages/Media";
import Auth from "./pages/Auth";
import AdminMedia from "./pages/AdminMedia";
import AdminSubmissions from "./pages/AdminSubmissions";
import Unsubscribe from "./pages/Unsubscribe";
import NotFound from "./pages/NotFound";
import Accessibility from "./pages/Accessibility";
import AdminImages from "./pages/AdminImages";
import { PageEnd } from "@/components/InstitutionalLayout";
import PendingPage from "@/pages/PendingPage";
import GovernancePage from "@/pages/GovernancePage";
import { governancePages } from "@/lib/governance";
import { pendingPages } from "@/lib/pendingPages";
import ComingSoon from "@/pages/ComingSoon";
import { shouldShowComingSoon } from "@/lib/comingSoon";

const showComingSoon = typeof window !== "undefined" && shouldShowComingSoon(window.location.hostname, window.location.pathname);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {showComingSoon ? <ComingSoon /> : (
      <BrowserRouter>
        <ScrollToTop />
        <RouteMetadata />
        <Navbar />
        <div>
        <Routes>
          {pendingPages.map(page => <Route key={page.path} path={page.path} element={<PendingPage />} />)}
          {governancePages.filter(page => page.path !== "/accessibility").map(page => <Route key={page.path} path={page.path} element={<GovernancePage />} />)}
          <Route path="/" element={<Index />} />
          <Route path="/what-we-do" element={<WhatWeDo />} />
          <Route path="/what-we-do/:slug" element={<ProgramPage />} />
          <Route path="/our-work/education-technology" element={<EducationTechnology />} />
          <Route path="/our-approach" element={<OurApproach />} />
          <Route path="/get-support" element={<GetSupport />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/impact/annual-reports" element={<AnnualReports />} />
          <Route path="/about" element={<About />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/pillars" element={<Pillars />} />
          <Route path="/webinar" element={<RedirectConference />} />
          <Route path="/conference" element={<RedirectConference />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/past" element={<PastEvents />} />
          <Route path="/events/reports" element={<EventReports />} />
          <Route path="/reports" element={<EventReports />} />
          <Route path="/events/:slug" element={<EventDetail />} />
          <Route path="/abuja-declaration" element={<AbujaDeclaration />} />
          <Route path="/who-should-attend" element={<WhoShouldAttend />} />
          <Route path="/founder" element={<Founder />} />
          <Route path="/about/founder" element={<Founder />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/projects/access-fund" element={<AccessFund />} />
          <Route path="/access-fund" element={<Navigate to="/projects/access-fund" replace />} />
          <Route path="/partner" element={<Partner />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/tanaa" element={<Tanaa />} />
          <Route path="/events/tanaa-1-0" element={<Navigate to="/tanaa" replace />} />
          <Route path="/community" element={<Community />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/accessibility" element={<Accessibility />} />
          <Route path="/tende" element={<Tende />} />
          <Route path="/join-tende" element={<JoinTende />} />
          <Route path="/media" element={<Media />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/admin" element={<Navigate to="/auth" replace />} />
          <Route path="/dashboard-login" element={<Navigate to="/auth" replace />} />
          <Route path="/dashboard" element={<Navigate to="/admin/media" replace />} />
          <Route path="/admin/media" element={<AdminMedia />} />
          <Route path="/admin/submissions" element={<AdminSubmissions />} />
          <Route path="/admin/images" element={<AdminImages />} />
          <Route path="/unsubscribe" element={<Unsubscribe />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <PageEnd />
        </div>
        <Footer />
      </BrowserRouter>
      )}
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;