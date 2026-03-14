import Link from "next/link";
import { mockStates } from "@/data/mockDatabase";
import SearchBar from "@/components/SearchBar";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-slate-50 border-b border-border py-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-primary mb-6 tracking-tight">
            Indian Economics Professor Forum
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-2xl px-4 text-center">
            A comprehensive, continually updating academic directory tracking economics faculty across Indian universities and research institutions.
          </p>
          <div className="w-full max-w-xl mx-auto shadow-sm rounded-md">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Browse by State Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 container mx-auto">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-primary mb-2">Browse by State</h2>
          <p className="text-slate-500">Explore universities and faculty by geographic region.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {mockStates.map((state) => (
            <Link 
              key={state.id} 
              href={`/state/${state.slug}`}
              className="group bg-white border border-border rounded-lg p-6 hover:border-slate-300 hover:shadow-sm transition-all text-center flex flex-col items-center justify-center min-h-[120px]"
            >
              <h3 className="text-lg font-semibold text-slate-800 group-hover:text-primary transition-colors">
                {state.name}
              </h3>
            </Link>
          ))}
          
          {/* Placeholder for expansion */}
          <div className="bg-slate-50 border border-dashed border-slate-300 rounded-lg p-6 text-center flex flex-col items-center justify-center min-h-[120px] text-slate-400">
            <span className="text-sm font-medium">More states coming soon</span>
          </div>
        </div>
      </section>
      
      {/* About Platform / Features Section */}
      <section className="py-16 bg-slate-50 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
          <h2 className="text-2xl font-bold text-primary mb-8">Platform Objectives</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-white p-6 rounded border border-border">
              <div className="text-accent mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2">Research Discovery</h3>
              <p className="text-slate-600 text-sm">Find experts in specific sub-fields of economics spanning micro theory, macro, development, and more.</p>
            </div>
            <div className="bg-white p-6 rounded border border-border">
              <div className="text-accent mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2">Institutional Mapping</h3>
              <p className="text-slate-600 text-sm">Navigate structured hierarchies of universities and their respective economics departments across India.</p>
            </div>
            <div className="bg-white p-6 rounded border border-border">
              <div className="text-accent mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2">Centralized Access</h3>
              <p className="text-slate-600 text-sm">A singular, unified resource for students, researchers, and policymakers to find academic contacts quickly.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
