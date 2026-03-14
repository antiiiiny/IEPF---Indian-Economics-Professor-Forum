import Link from "next/link";
import SearchBar from "@/components/SearchBar";

export default function Navbar() {
  return (
    <header className="bg-primary text-white sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between h-auto sm:h-16 py-4 sm:py-0 gap-4 sm:gap-0">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="font-bold text-2xl tracking-tight flex items-center gap-2">
              <span className="text-accent uppercase">IEPF</span>
              <span className="text-sm font-medium hidden md:block text-slate-200 border-l border-slate-500 pl-2">
                Indian Economics Professor Forum
              </span>
            </Link>
          </div>
          <div className="flex flex-1 items-center justify-center w-full max-w-md mx-4">
            <SearchBar />
          </div>
          <nav className="flex space-x-6 text-sm font-medium">
            <Link href="/states" className="hover:text-accent transition-colors">
              Browse by State
            </Link>
            <Link href="/research-areas" className="hover:text-accent transition-colors">
              Research Areas
            </Link>
            <Link href="/about" className="hover:text-accent transition-colors">
              About
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
