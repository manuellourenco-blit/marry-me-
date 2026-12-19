/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { InquiryModal } from './components/InquiryModal';
import { HomePage } from './pages/HomePage';
import { PackagesPage } from './pages/PackagesPage';
import { LocationsPage } from './pages/LocationsPage';
import { StoriesPage } from './pages/StoriesPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';

const PageRouter: React.FC = () => {
  const { route } = useApp();

  switch (route) {
    case '/pacotes':
      return <PackagesPage />;
    case '/locais':
      return <LocationsPage />;
    case '/portfolio':
      return <StoriesPage />;
    case '/sobre':
      return <AboutPage />;
    case '/blog':
      return <BlogPage />;
    case '/':
    default:
      return <HomePage />;
  }
};

export default function App() {
  return (
    <AppProvider>
      <div className="flex min-h-screen flex-col bg-[#FFF9F6] text-[#352B3D]">
        <Header />
        <main className="flex-1 overflow-x-clip pt-[68px]">
          <PageRouter />
        </main>
        <Footer />
        <WhatsAppButton />
        <InquiryModal />
      </div>
    </AppProvider>
  );
}
