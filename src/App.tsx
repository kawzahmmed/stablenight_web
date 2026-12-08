import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { SiteMenu } from './components/SiteMenu';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { BooksPage } from './pages/BooksPage';
import { IdPage } from './pages/IdPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function AppShell() {
  const { t, route } = useApp();

  const renderPage = () => {
    switch (route) {
      case '/books':
        return <BooksPage />;
      case '/id':
        return <IdPage />;
      case '/about':
        return <AboutPage />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <Navbar />
      <SiteMenu />
      <main id="main">{renderPage()}</main>
      <Footer />
    </>
  );
}

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
