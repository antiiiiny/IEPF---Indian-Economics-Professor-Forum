import Link from "next/link";
import { Professor, University } from "../types";

interface ProfessorCardProps {
  professor: Professor;
  university?: University; // Optional, to display university name if we have it
}

export default function ProfessorCard({ professor, university }: ProfessorCardProps) {
  return (
    <div className="bg-white border border-border rounded-lg p-6 hover:border-slate-300 transition-colors flex flex-col h-full">
      <div className="flex-grow">
        <h3 className="font-semibold text-lg text-primary mb-1">
          <Link href={`/professor/${professor.slug}`} className="hover:text-accent transition-colors">
            {professor.name}
          </Link>
        </h3>
        <p className="text-slate-700 text-sm font-medium mb-1">{professor.title}</p>
        
        {university && (
          <p className="text-slate-500 text-sm mb-4">
            <Link href={`/university/${university.slug}`} className="hover:underline">
              {university.name}
            </Link>
          </p>
        )}

        {professor.research_areas.length > 0 && (
          <div className="mt-4">
            <h4 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">Research Areas</h4>
            <div className="flex flex-wrap gap-2">
              {professor.research_areas.map((area, index) => (
                <span key={index} className="inline-block bg-slate-50 border border-slate-200 text-slate-600 text-xs px-2 py-1 rounded">
                  {area}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-6 pt-4 border-t border-slate-100">
        <Link 
          href={`/professor/${professor.slug}`} 
          className="inline-flex items-center text-sm font-medium text-primary hover:text-accent transition-colors"
        >
          View Profile
          <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
