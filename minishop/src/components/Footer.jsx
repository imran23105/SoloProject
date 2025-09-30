export default function Footer() {
  return (
    <footer className="bg-yellow-600 text-white mt-8">
      <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left */}
        <div className="text-center md:text-left">
          <p className="text-sm">© {new Date().getFullYear()} MiniShop. All rights reserved.</p>
          <p className="text-xs">Built with React, Context API & Tailwind CSS</p>
        </div>

        {/* Right */}
        <div className="flex gap-6 text-sm">
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Explore More
          </a>
        </div>
      </div>
    </footer>
  );
}
