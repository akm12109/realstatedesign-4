import { Button } from './ui/button';
import { Input } from './ui/input';

const ContactForm = () => {
  return (
    <section id="contact" className="py-20 sm:py-32 bg-sage-green/30">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-5xl md:text-7xl italic text-center mb-12">
          Begin Your Journey
        </h2>
        <div className="max-w-2xl mx-auto p-8 md:p-12 bg-cream rounded-2xl shadow-lg">
          <form className="space-y-8">
            <Input
              type="text"
              placeholder="Your Name"
              className="bg-transparent border-0 border-b-2 border-forest/30 rounded-none focus:border-terracotta focus-visible:ring-0"
            />
            <Input
              type="email"
              placeholder="Your Email"
              className="bg-transparent border-0 border-b-2 border-forest/30 rounded-none focus:border-terracotta focus-visible:ring-0"
            />
            <Button
              type="submit"
              size="lg"
              className="w-full bg-terracotta text-cream hover:bg-terracotta/90 rounded-full px-8 py-6 text-lg font-bold"
            >
              Request a Private Tour
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};
export default ContactForm;
