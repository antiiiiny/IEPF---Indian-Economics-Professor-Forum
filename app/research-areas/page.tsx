import Link from "next/link";
import { mockProfessors } from "@/data/mockDatabase";

export default function ResearchAreasPage() {
  // Extract unique research areas
  const allAreas = mockProfessors.flatMap(p => p.research_areas);
  const uniqueAreas = Array.from(new Set(allAreas)).sort();

  // For visual structuring, group by letter
  const groupedAreas = uniqueAreas.reduce((acc, area) => {
    const letter = area.charAt(0).toUpperCase();
    if (!acc[letter]) {
      acc[letter] = [];
    }
    acc[letter].push(area);
    return acc;
  }, {} as Record<string, string[]>);

  const alphabet = Object.keys(groupedAreas).sort();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-12 pb-6 border-b border-border text-center max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-4 tracking-tight">Browse Research Areas</h1>
        <p className="text-slate-600 text-lg">
          Discover economics faculty across India specializing in specific fields, topics, and methodologies.
        </p>
      </div>

      <div className="max-w-5xl mx-auto">
        {alphabet.length > 0 ? (
          <div className="space-y-12">
            {alphabet.map(letter => (
              <div key={letter} className="flex flex-col sm:flex-row items-baseline border-b border-slate-100 pb-8 last:border-0">
                <div className="w-16 font-bold text-4xl text-slate-200 mb-4 sm:mb-0 select-none">
                  {letter}
                </div>
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6">
                  {groupedAreas[letter].map(area => (
                    <Link 
                      key={area} 
                      href={`/search?q=${encodeURIComponent(area)}`}
                      className="text-slate-700 hover:text-accent font-medium transition-colors p-2 -ml-2 rounded hover:bg-slate-50 inline-block"
                    >
                      {area}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-slate-500 bg-slate-50 border border-dashed border-border rounded">
            Research areas data is currently being indexed. Please check back later.
          </div>
        )}
      </div>
    </div>
  );
}
