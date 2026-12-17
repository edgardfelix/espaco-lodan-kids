import { useEffect, useState } from 'react';
import { ThemeProvider } from 'styled-components';
import { Footer, FloatingWhatsApp } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuoteForm } from './components/QuoteForm';
import {
  ComoFunciona,
  Espaco,
  Festas,
  GrupoDonizetti,
  Localizacao,
} from './components/Sections';
import { Skeleton } from './components/Skeleton';
import { GlobalStyle } from './styles/GlobalStyle';
import { theme } from './styles/theme';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Header />
      <main>
        {loading ? (
          <Skeleton />
        ) : (
          <>
            <Hero />
            <Espaco />
            <Festas />
            <ComoFunciona />
            <QuoteForm />
            <Localizacao />
            <GrupoDonizetti />
          </>
        )}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </ThemeProvider>
  );
}
