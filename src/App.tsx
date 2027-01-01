import { useEffect } from 'react';
import { usePopupControl } from './services/popup-control.service';
import { LoggingService } from './services/logging.service';
import AppHero from './components/AppHero/AppHero';
import AppPopup from './components/AppPopup/AppPopup';
import AppPrimaryBadges from './components/AppPrimaryBadges/AppPrimaryBadges';
import AppProjects from './components/AppProjects/AppProjects';
import AppFooter from './components/AppFooter/AppFooter';

const App = () => {
  const {
    showPopup,
    showPopupHandler,
    closePopupHandler,
  } = usePopupControl();

  useEffect(() => {
    LoggingService('Page Loaded');
  }, []);

  return (
    <>
      {showPopup && <AppPopup closePopup={closePopupHandler} />}
      <main>
        <AppHero openContact={showPopupHandler} />
        <section className="section section-green" aria-labelledby="certifications">
          <h2 id="certifications">Certifications</h2>
          <AppPrimaryBadges />
        </section>
        <section className="section" aria-labelledby="projects">
          <h2 id="projects">Projects</h2>
          <AppProjects />
        </section>
      </main>
      <AppFooter openContact={showPopupHandler} />
    </>
  );
};

export default App;
