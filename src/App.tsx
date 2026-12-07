import { useCallback, useEffect, useState } from 'react';
import { Preloader } from './components/Preloader';
import { PullMeNav, type AppRoute } from './components/PullMeNav';
import { HeroSection } from './components/HeroSection';
import { WaveBand } from './components/WaveBand';
import { TapeSliderSection } from './components/TapeSliderSection';
import { GiantPinningSection } from './components/GiantPinningSection';
import { MakeItStickSection } from './components/MakeItStickSection';
import { PhysicsFooter } from './components/PhysicsFooter';
import { ProductsPage } from './components/ProductsPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { AboutPage } from './components/AboutPage';
import { NewsPage } from './components/NewsPage';
import { ContactPage } from './components/ContactPage';
import { CustomCursor } from './components/CustomCursor';

function resolveRouteFromPathname(pathname: string): AppRoute {
  if (pathname === '/products' || pathname === '/products/') return '/products';
  if (pathname.startsWith('/products/')) {
    const slug = pathname.replace('/products/', '').replace(/\/$/, '');
    if (slug) return `/products/${slug}`;
  }
  if (pathname === '/about' || pathname === '/about/') return '/about';
  if (pathname === '/news' || pathname === '/news/') return '/news';
  if (pathname === '/contact' || pathname === '/contact/') return '/contact';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? resolveRouteFromPathname(window.location.pathname) : '/'
  );
  const [, setReady] = useState(false);

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    if (typeof window !== 'undefined') {
      const search = window.location.search;
      window.history.pushState({}, '', `${nextRoute}${search}`);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRouteFromPathname(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  const isProductDetail = route.startsWith('/products/');
  const productSlug = isProductDetail ? route.replace('/products/', '') : '';

  return (
    <div className="min-h-screen w-full relative">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#003900] focus:text-[#B6FE00] focus:font-bold"
      >
        Skip to content
      </a>

      <CustomCursor />
      <Preloader onComplete={handlePreloaderComplete} />
      <PullMeNav currentRoute={route} onNavigate={navigate} />

      <main id="main">
        {route === '/' && (
          <>
            <HeroSection />
            <WaveBand />
            <TapeSliderSection onNavigate={navigate} />
            <GiantPinningSection />
            <MakeItStickSection onNavigate={navigate} />
          </>
        )}

        {route === '/products' && <ProductsPage onNavigate={navigate} />}
        {isProductDetail && <ProductDetailPage slug={productSlug} onNavigate={navigate} />}
        {route === '/about' && <AboutPage onNavigate={navigate} />}
        {route === '/news' && <NewsPage onNavigate={navigate} />}
        {route === '/contact' && <ContactPage onNavigate={navigate} />}

        <PhysicsFooter key={route} onNavigate={navigate} />
      </main>
    </div>
  );
}
