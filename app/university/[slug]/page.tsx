import { notFound } from "next/navigation";
import Link from "next/link";
import { mockUniversities, mockCities, mockStates, mockProfessors } from "@/data/mockDatabase";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProfessorCard from "@/components/ProfessorCard";

export default async function UniversityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const university = mockUniversities.find(u => u.slug === slug);
  
  if (!university) {
    notFound();
  }

  const city = mockCities.find(c => c.id === university.city_id);
  const state = city ? mockStates.find(s => s.id === city.state_id) : undefined;
  
  const faculty = mockProfessors.filter(p => p.university_id === university.id);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[
        ...(state ? [{ label: state.name, href: `/state/${state.slug}` }] : []),
        ...(city ? [{ label: city.name, href: `/city/${city.slug}` }] : []),
        { label: university.name }
      ]} />
      
      <div className="mb-10 pb-6 border-b border-border flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2 tracking-tight">
            {university.name}
          </h1>
          <p className="text-lg text-slate-600 font-medium mb-1">{university.department}</p>
          {city && state && (
            <p className="text-slate-500 flex items-center mb-4">
              <svg className="w-4 h-4 mr-1 pb-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {city.name}, {state.name}
            </p>
          )}
        </div>
        
        {university.website && (
          <a 
            href={university.website} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors"
          >
            Visit University Website
            <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-primary mb-6">Economics Faculty ({faculty.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {faculty.length > 0 ? (
            faculty.map(prof => (
              <ProfessorCard 
                key={prof.id} 
                professor={prof} 
              />
            ))
          ) : (
            <div className="col-span-full py-12 text-center bg-slate-50 border border-dashed border-slate-300 rounded text-slate-500">
              No faculty records currently available for this institution.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
