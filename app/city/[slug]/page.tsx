import { notFound } from "next/navigation";
import { mockStates, mockCities, mockUniversities, mockProfessors } from "@/data/mockDatabase";
import Breadcrumbs from "@/components/Breadcrumbs";
import UniversityCard from "@/components/UniversityCard";

export default async function CityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = mockCities.find(c => c.slug === slug);
  
  if (!city) {
    notFound();
  }

  const state = mockStates.find(s => s.id === city.state_id);
  const cityUniversities = mockUniversities.filter(u => u.city_id === city.id);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {state && (
        <Breadcrumbs items={[
          { label: state.name, href: `/state/${state.slug}` },
          { label: city.name }
        ]} />
      )}
      
      <div className="mb-10 pb-6 border-b border-border">
        <h1 className="text-3xl font-bold text-primary mb-2">Economics Institutions in {city.name}</h1>
        <p className="text-slate-600">Universities and research centers located in the city of {city.name}.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cityUniversities.length > 0 ? (
          cityUniversities.map(uni => {
            const profCount = mockProfessors.filter(p => p.university_id === uni.id).length;
            return (
              <UniversityCard 
                key={uni.id} 
                university={uni} 
                city={city} 
                professorCount={profCount} 
              />
            );
          })
        ) : (
          <div className="col-span-full py-12 text-center bg-slate-50 border border-dashed border-slate-300 rounded text-slate-500">
            No affiliated universities found in this city yet.
          </div>
        )}
      </div>
    </div>
  );
}
