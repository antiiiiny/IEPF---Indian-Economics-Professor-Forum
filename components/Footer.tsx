import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-border mt-16 py-12 text-slate-600 text-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2 space-y-4">
          <span className="font-bold text-xl text-primary flex items-center gap-2 tracking-tight">
            IEPF <span className="text-accent">•</span> Indian Economics Professor Forum
          </span>
          <p className="max-w-md">
            A comprehensive, structured academic directory of economics faculty, researchers, and institutions across India.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-primary mb-4 uppercase tracking-wider text-xs">Platform</h3>
          <ul className="space-y-2">
            <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
            <li><Link href="/data-sources" className="hover:text-primary transition-colors">Data Sources</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-primary mb-4 uppercase tracking-wider text-xs">Support</h3>
          <ul className="space-y-2">
            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            <li><Link href="/submit-correction" className="hover:text-primary transition-colors">Submit Corrections</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>&copy; {currentYear} Indian Economics Professor Forum. All rights reserved.</p>
        <p className="text-slate-400">Academic Discovery Project</p>
      </div>
    </footer>
  );
}
