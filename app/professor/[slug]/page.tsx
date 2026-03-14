import { notFound } from "next/navigation";
import Link from "next/link";
import { mockProfessors, mockUniversities, mockCities, mockStates, mockPublications } from "@/data/mockDatabase";
import Breadcrumbs from "@/components/Breadcrumbs";

export default async function ProfessorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const professor = mockProfessors.find(p => p.slug === slug);
  
  if (!professor) {
    notFound();
  }

  const university = mockUniversities.find(u => u.id === professor.university_id);
  const city = university ? mockCities.find(c => c.id === university.city_id) : undefined;
  const state = city ? mockStates.find(s => s.id === city.state_id) : undefined;
  
  const publications = mockPublications.filter(pub => pub.professor_id === professor.id);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-5xl">
      <Breadcrumbs items={[
        ...(state ? [{ label: state.name, href: `/state/${state.slug}` }] : []),
        ...(city ? [{ label: city.name, href: `/city/${city.slug}` }] : []),
        ...(university ? [{ label: university.name, href: `/university/${university.slug}` }] : []),
        { label: professor.name }
      ]} />
      
      {/* Profile Header */}
      <div className="bg-white border border-border rounded-lg p-6 sm:p-10 mb-8 mt-4 flex flex-col md:flex-row gap-8 items-start">
        <div className="w-32 h-32 sm:w-40 sm:h-40 bg-slate-100 rounded flex-shrink-0 border border-slate-200 overflow-hidden flex items-center justify-center text-slate-300">
          {professor.photo_url ? (
            <img src={professor.photo_url} alt={professor.name} className="w-full h-full object-cover" />
          ) : (
            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          )}
        </div>
        
        <div className="flex-grow">
          <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2">{professor.name}</h1>
          <p className="text-xl text-slate-700 font-medium mb-3">{professor.title}</p>
          
          {university && (
            <div className="flex items-center text-slate-600 mb-6">
              <svg className="w-5 h-5 mr-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <Link href={`/university/${university.slug}`} className="hover:text-accent font-medium transition-colors">
                {university.name}
              </Link>
            </div>
          )}

          {professor.research_areas.length > 0 && (
            <div>
              <h2 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">Primary Research Areas</h2>
              <div className="flex flex-wrap gap-2">
                {professor.research_areas.map((area, index) => (
                  <span key={index} className="inline-block bg-slate-50 border border-slate-200 text-slate-700 px-3 py-1 rounded text-sm">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* Biography */}
          <section>
            <h3 className="text-2xl font-bold text-primary mb-4 pb-2 border-b border-border">Biography</h3>
            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
              <p>{professor.bio || "No biography provided."}</p>
            </div>
          </section>

          {/* Publications */}
          <section>
            <h3 className="text-2xl font-bold text-primary mb-4 pb-2 border-b border-border">Recent Selected Publications</h3>
            {publications.length > 0 ? (
              <div className="space-y-4">
                {publications.map(pub => (
                  <div key={pub.id} className="bg-white border border-border rounded p-4">
                    <h4 className="font-semibold text-slate-800 text-lg mb-1">{pub.title}</h4>
                    <p className="text-slate-600 mb-2">
                      {pub.authors.join(", ")} ({pub.year}) • <span className="italic">{pub.journal}</span>
                    </p>
                    {pub.link && (
                      <a href={pub.link} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-medium">
                        View Publication
                      </a>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500 italic">No publications listed yet.</p>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Details */}
          <div className="bg-slate-50 border border-border rounded-lg p-6">
            <h3 className="font-bold text-primary mb-4 pb-2 border-b border-slate-200">Contact & Links</h3>
            <ul className="space-y-4">
              {professor.email && (
                <li className="flex items-start">
                  <svg className="w-5 h-5 mr-3 text-slate-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <div>
                    <span className="block text-xs uppercase text-slate-500 font-semibold">Email</span>
                    <a href={`mailto:${professor.email}`} className="text-primary hover:text-accent font-medium break-all">
                      {professor.email}
                    </a>
                  </div>
                </li>
              )}
              
              {professor.personal_website && (
                <li className="flex items-start">
                  <svg className="w-5 h-5 mr-3 text-slate-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  <div>
                    <span className="block text-xs uppercase text-slate-500 font-semibold">Website</span>
                    <a href={professor.personal_website} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent font-medium break-all">
                      Personal Page
                    </a>
                  </div>
                </li>
              )}

              {professor.google_scholar && (
                <li className="flex items-start">
                  <svg className="w-5 h-5 mr-3 text-slate-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <div>
                    <span className="block text-xs uppercase text-slate-500 font-semibold">Scholar</span>
                    <a href={professor.google_scholar} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent font-medium break-all">
                      Google Scholar Profile
                    </a>
                  </div>
                </li>
              )}

              {professor.linkedin && (
                <li className="flex items-start">
                  <svg className="w-5 h-5 mr-3 text-slate-400 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  <div>
                    <span className="block text-xs uppercase text-slate-500 font-semibold">Network</span>
                    <a href={professor.linkedin} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent font-medium break-all">
                      LinkedIn Profile
                    </a>
                  </div>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
