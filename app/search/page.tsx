import Link from "next/link";
import { mockProfessors, mockUniversities, mockStates, mockCities } from "@/data/mockDatabase";
import ProfessorCard from "@/components/ProfessorCard";
import UniversityCard from "@/components/UniversityCard";
import SearchBar from "@/components/SearchBar";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.toLowerCase() || "";

  // Perform search across mock entities
  const matchedProfessors = mockProfessors.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.research_areas.some(area => area.toLowerCase().includes(query))
  );

  const matchedUniversities = mockUniversities.filter(u => 
    u.name.toLowerCase().includes(query) || 
    u.department.toLowerCase().includes(query)
  );

  const matchedCities = mockCities.filter(c => c.name.toLowerCase().includes(query));
  const matchedStates = mockStates.filter(s => s.name.toLowerCase().includes(query));

  const totalResults = matchedProfessors.length + matchedUniversities.length + matchedCities.length + matchedStates.length;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      <div className="max-w-3xl mx-auto mb-10">
        <h1 className="text-3xl font-bold text-primary mb-6">Search Directory</h1>
        <SearchBar />
        {query && (
          <p className="mt-4 text-slate-600">
            {totalResults} {totalResults === 1 ? 'result' : 'results'} found for <span className="font-semibold text-slate-900">"{q}"</span>
          </p>
        )}
      </div>

      {!query && (
        <div className="text-center py-20 text-slate-500 bg-slate-50 rounded-lg border border-dashed border-border">
          Enter a term above to search across professors, research areas, and universities.
        </div>
      )}

      {query && totalResults === 0 && (
        <div className="text-center py-20 text-slate-500 bg-slate-50 rounded-lg border border-dashed border-border">
          No matches found for "{q}". Try checking spelling or using a broader term.
        </div>
      )}

      {query && totalResults > 0 && (
        <div className="space-y-12">
          {/* Professors Results */}
          {matchedProfessors.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6 pb-2 border-b border-border">
                Professors ({matchedProfessors.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {matchedProfessors.map(prof => {
                  const uni = mockUniversities.find(u => u.id === prof.university_id);
                  return (
                    <ProfessorCard key={prof.id} professor={prof} university={uni} />
                  );
                })}
              </div>
            </section>
          )}

          {/* Universities Results */}
          {matchedUniversities.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6 pb-2 border-b border-border">
                Universities ({matchedUniversities.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {matchedUniversities.map(uni => {
                  const city = mockCities.find(c => c.id === uni.city_id);
                  const profCount = mockProfessors.filter(p => p.university_id === uni.id).length;
                  return (
                    <UniversityCard key={uni.id} university={uni} city={city} professorCount={profCount} />
                  );
                })}
              </div>
            </section>
          )}

          {/* Regions Results */}
          {(matchedStates.length > 0 || matchedCities.length > 0) && (
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6 pb-2 border-b border-border">
                Locations
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {matchedStates.map(state => (
                  <Link href={`/state/${state.slug}`} key={state.id}>
                    <div className="bg-white border border-border rounded p-4 hover:border-slate-300 transition-colors">
                      <h3 className="font-semibold text-primary">{state.name}</h3>
                      <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">State</p>
                    </div>
                  </Link>
                ))}
                {matchedCities.map(city => {
                  const state = mockStates.find(s => s.id === city.state_id);
                  return (
                    <Link href={`/city/${city.slug}`} key={city.id}>
                      <div className="bg-white border border-border rounded p-4 hover:border-slate-300 transition-colors">
                        <h3 className="font-semibold text-primary">{city.name}</h3>
                        <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider">City {state && `in ${state.name}`}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
