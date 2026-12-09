import Navbar from '@/components/Navbar';
import Contact from '@/components/Contact';

export const metadata = {
  title: 'Contact · Taskmaverick',
  description: 'Questions, pricing, or a demo for your team. Get in touch with Taskmaverick.',
};

export default function ContactPage() {
  return (
    <div className="page">
      <Navbar returnHome />
      <Contact />
    </div>
  );
}
