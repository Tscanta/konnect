import WelcomeNavbar from '../components/welcome/WelcomeNavbar';
import HeroSection from '../components/welcome/HeroSection';
import FeaturesSection from '../components/welcome/FeaturesSection';
import HowItWorksSection from '../components/welcome/HowItWorksSection';
import WelcomeFooter from '../components/welcome/WelcomeFooter';

export default function WelcomePage({ onLogin }) {
  return (
    <div className="min-h-screen bg-white">
      <WelcomeNavbar onLogin={onLogin} />
      <main>
        <HeroSection onLogin={onLogin} />
        <FeaturesSection />
        <HowItWorksSection />
      </main>
      <WelcomeFooter />
    </div>
  );
}