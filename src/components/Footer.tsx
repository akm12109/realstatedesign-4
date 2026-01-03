const Footer = () => {
  return (
    <footer className="bg-cream py-8">
      <div className="container mx-auto text-center text-forest">
        <p>&copy; {new Date().getFullYear()} Vana Estate. All rights reserved.</p>
        <p className="text-sm mt-2">Designed for a life in full bloom.</p>
      </div>
    </footer>
  );
};

export default Footer;
