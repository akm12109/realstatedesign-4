import NatureHero from '@/components/NatureHero';
import AQIMonitor from '@/components/AQIMonitor';
import ProjectShowcase from '@/components/ProjectShowcase';
import MasterPlan from '@/components/MasterPlan';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <NatureHero />
        <AQIMonitor />
        <ProjectShowcase />
        <MasterPlan />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
