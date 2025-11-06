function Footer() {
  return (
    <footer className="bg-gray-950 py-8">
      <div className="container mx-auto px-6 text-center">
        <p className="text-gray-400">
          &copy; {new Date().getFullYear()} Gokul Manickam. Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
