import Hero from './components/Hero';
import Story from './components/Story';
import Benefits from './components/Benefits';
import Journey from './components/Journey';
import GlobalImpact from './components/GlobalImpact';
import Values from './components//Values';
import TeamQuote from './components/TeamQuote';
import FinalCTA from './components/FinalCTA';

export const metadata = {
  title: 'About • A Global Community of Passionate Learners & Educators',
};

export default function About() {
  return (
    <>
      <Hero />
      <Story />
      <Benefits />
      <Journey />
      <Values />
      <TeamQuote />
      <FinalCTA />
      <GlobalImpact />
    
      
      
    </>
  );
}