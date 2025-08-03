import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface PlaceholderProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function Placeholder({ title, description, icon }: PlaceholderProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-slate-800">{title}</h1>
            <Link to="/home">
              <Button variant="ghost" size="sm" className="p-2">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="text-center max-w-sm">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center mb-6">
            {icon}
          </div>
          
          <h2 className="text-2xl font-bold text-slate-800 mb-3">{title}</h2>
          <p className="text-slate-600 mb-8">{description}</p>
          
          <div className="space-y-3">
            <p className="text-sm text-slate-500">
              This feature is coming soon! Continue exploring HelloHawk or let us know what you'd like to see here.
            </p>
            
            <div className="flex gap-3">
              <Button asChild variant="outline" className="flex-1">
                <Link to="/home">Go Home</Link>
              </Button>
              <Button asChild className="flex-1 bg-hawk-600 hover:bg-hawk-700">
                <Link to="/feedback">Give Feedback</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200">
        <div className="grid grid-cols-4 py-2">
          <Link to="/home" className="flex flex-col items-center py-2 px-4">
            <svg className="w-5 h-5 text-slate-400 mb-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            <span className="text-xs text-slate-400">Home</span>
          </Link>
          
          <Link to="/discover" className="flex flex-col items-center py-2 px-4">
            <svg className="w-5 h-5 text-slate-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-xs text-slate-400">Discover</span>
          </Link>
          
          <Link to="/events" className="flex flex-col items-center py-2 px-4">
            <svg className="w-5 h-5 text-slate-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-slate-400">Events</span>
          </Link>
          
          <Link to="/profile" className="flex flex-col items-center py-2 px-4">
            <svg className="w-5 h-5 text-slate-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-xs text-slate-400">Profile</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
