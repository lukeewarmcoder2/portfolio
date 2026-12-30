import PortfolioShell from '../components/PortfolioShell';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import CurrentlyBuilding from '../sections/CurrentlyBuilding';
import Certifications from '../sections/Certifications';
import TechStack from '../sections/TechStack';
import GitHubStats from '../sections/GitHubStats';
import Contact from '../sections/Contact';
import Footer from '../sections/Footer';
import SectionDivider from '../components/SectionDivider';

export default function Home() {
    return (
        <PortfolioShell>
            <main>
                <Hero />
                <SectionDivider seed={0} />
                <About />
                <SectionDivider flip seed={1} />
                <Skills />
                <SectionDivider seed={2} />
                <Projects />
                <SectionDivider flip seed={3} />
                <CurrentlyBuilding />
                <SectionDivider seed={4} />
                <Certifications />
                <SectionDivider flip seed={5} />
                <TechStack />
                <SectionDivider seed={6} />
                <GitHubStats />
                <SectionDivider flip seed={7} />
                <Contact />
            </main>
            <Footer />
        </PortfolioShell>
    );
}
