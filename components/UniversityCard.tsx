import Link from "next/link";
import { University, City } from "../types";

interface UniversityCardProps {
  university: University;
  city?: City;
  professorCount?: number;
}

export default function UniversityCard({ university, city, professorCount = 0 }: UniversityCardProps) {
  return (
    <Link href={`/university/${university.slug}`} className="block group h-full">
      <div className="bg-white border border-border rounded-lg p-6 h-full group-hover:border-slate-300 transition-colors flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-lg text-primary group-hover:text-accent transition-colors mb-2">
            {university.name}
          </h3>
          <p className="text-slate-600 text-sm mb-1">{university.department}</p>
          {city && (
            <p className="text-slate-500 text-sm flex items-center mt-3">
              <svg className="w-4 h-4 mr-1 pb-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {city.name}
            </p>
          )}
        </div>
        
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-600">
            {professorCount} {professorCount === 1 ? 'Professor' : 'Professors'}
          </span>
          <span className="text-primary group-hover:text-accent transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
