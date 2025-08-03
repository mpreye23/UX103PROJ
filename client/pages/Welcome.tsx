import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-hawk-50 via-white to-gold-50 flex flex-col">
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Logo and Branding */}
        <div className="text-center mb-12">
          <div className="relative mb-6">
            {/* Hawk Logo */}
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-hawk-500 to-hawk-600 rounded-full flex items-center justify-center shadow-lg shadow-hawk-200">
              <svg 
                viewBox="0 0 24 24" 
                className="w-12 h-12 text-white"
                fill="currentColor"
              >
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L19 5L17 7V9L15 11V13L13.5 14.5C13.1 14.9 12.6 15.1 12 15.1S10.9 14.9 10.5 14.5L9 13V11L7 9V7L5 5L3 7V9L5 11V15L7 17V22H9V18L10.5 16.5C11.3 15.7 12.7 15.7 13.5 16.5L15 18V22H17V17L19 15V11L21 9Z"/>
              </svg>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gold-400 rounded-full opacity-80"></div>
            <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-hawk-300 rounded-full opacity-60"></div>
          </div>
          
          <h1 className="text-4xl font-bold text-slate-800 mb-3">
            Hello<span className="text-hawk-600">Hawk</span>
          </h1>
          <p className="text-lg text-slate-600 mb-2">
            Discover clubs & events at Laurier
          </p>
          <p className="text-sm text-slate-500 max-w-sm mx-auto">
            Connect with student organizations, find exciting events, and make the most of your university experience
          </p>
        </div>

        {/* Feature Icons */}
        <div className="grid grid-cols-3 gap-8 mb-12 w-full max-w-sm">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto bg-hawk-100 rounded-xl flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-hawk-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <p className="text-xs text-slate-600 font-medium">Find Clubs</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 mx-auto bg-gold-100 rounded-xl flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-xs text-slate-600 font-medium">Events</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 mx-auto bg-emerald-100 rounded-xl flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <p className="text-xs text-slate-600 font-medium">Connect</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-sm space-y-4">
          <Button 
            asChild
            size="lg" 
            className="w-full bg-gradient-to-r from-hawk-500 to-hawk-600 hover:from-hawk-600 hover:to-hawk-700 text-white shadow-lg shadow-hawk-200 h-12 rounded-xl font-semibold"
          >
            <Link to="/login">Login</Link>
          </Button>
          
          <Button 
            asChild
            variant="outline" 
            size="lg" 
            className="w-full border-2 border-hawk-200 text-hawk-700 hover:bg-hawk-50 h-12 rounded-xl font-semibold"
          >
            <Link to="/signup">Sign Up</Link>
          </Button>
        </div>

        {/* Quick Access */}
        <div className="mt-8 text-center">
          <Link 
            to="/home" 
            className="text-sm text-hawk-600 hover:text-hawk-700 font-medium flex items-center justify-center gap-1"
          >
            Continue as guest
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 pb-6">
        <div className="text-center text-xs text-slate-400 space-y-1">
          <p>Made for Wilfrid Laurier University students</p>
          <div className="flex items-center justify-center gap-4">
            <span>Privacy</span>
            <span>•</span>
            <span>Terms</span>
            <span>•</span>
            <span>Support</span>
          </div>
        </div>
      </div>
    </div>
  );
}
