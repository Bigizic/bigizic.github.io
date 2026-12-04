import { usePhase } from './hooks/usePhase';
import { Hero } from './portfolio/Hero';
import { Footer, Nav, Stage } from './portfolio/Layout';
import { Stickers } from './portfolio/Stickers';
import {
  Contact,
  Education,
  NowBuilding,
  Projects,
  Shopify,
  SideProjects,
  Skills,
  Work,
} from './portfolio/Sections';

function App() {
  const phase = usePhase();

  return (
    <>
      <Stage />
      <Stickers />
      <Nav phase={phase} />
      <div className="page">
        <main className="wrap" id="top">
          <Hero phase={phase} />
          <NowBuilding />
          <Work />
          <Shopify />
          <SideProjects />
          <Projects />
          <Skills />
          <Education />
          <Contact />
          <Footer phase={phase} />
        </main>
      </div>
    </>
  );
}

export default App;
