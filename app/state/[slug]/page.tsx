import { notFound } from "next/navigation";
import Link from "next/link";
import { mockStates, mockCities, mockUniversities } from "@/data/mockDatabase";
import Breadcrumbs from "@/components/Breadcrumbs";

export default async function StatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const state = mockStates.find(s => s.slug === slug);
  
  if (!state) {
    notFound();
  }

  const stateCities = mockCities.filter(c => c.state_id === state.id);
  const stateUniversityIds = stateCities.map(c => c.id);
  const topUniversities = mockUniversities.filter(u => stateUniversityIds.includes(u.city_id));

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: state.name }]} />
      
      <div className="mb-10 pb-6 border-b border-border">
        <h1 className="text-3xl font-bold text-primary mb-2">Universities in {state.name}</h1>
        <p className="text-slate-600">Browse economics departments and professors located in {state.name}.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-slate-50 border border-border rounded p-6 sticky top-24">
            <h2 className="font-semibold text-primary mb-4 pb-2 border-b border-slate-200">Cities</h2>
            {stateCities.length > 0 ? (
              <ul className="space-y-2">
                {stateCities.map(city => (
                  <li key={city.id}>
                    <Link href={`/city/${city.slug}`} className="text-slate-600 hover:text-accent font-medium text-sm transition-colors">
                      {city.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">No cities found.</p>
            )}
          </div>
        </div>
        
        <div className="lg:col-span-3">
          <h2 className="font-semibold text-xl text-primary mb-6">Featured Institutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topUniversities.length > 0 ? (
              topUniversities.map(uni => {
                const city = stateCities.find(c => c.id === uni.city_id);
                return (
                  <Link href={`/university/${uni.slug}`} key={uni.id} className="block group">
                    <div className="bg-white border border-border rounded-lg p-6 group-hover:border-slate-300 transition-colors h-full flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-lg text-primary group-hover:text-accent transition-colors mb-2">
                          {uni.name}
                        </h3>
                        <p className="text-slate-600 text-sm mb-3">
                          {uni.department}
                        </p>
                        {city && (
                          <p className="text-slate-500 text-sm flex items-center">
                            <svg className="w-4 h-4 mr-1 pb-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {city.name}
                          </p>
                        )}
                      </div>
                      <div className="mt-6 text-sm font-medium text-primary group-hover:text-accent transition-colors flex items-center">
                        View Faculty 
                        <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                )
              })
            ) : (
              <div className="col-span-2 py-10 text-center bg-slate-50 border border-dashed border-slate-300 rounded text-slate-500">
                Data for universities in this state is pending update.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
