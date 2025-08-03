import Placeholder from "./Placeholder";

export default function Login() {
  return (
    <Placeholder
      title="Login"
      description="Sign in to your HelloHawk account to access personalized club recommendations, RSVP to events, and connect with the Laurier community."
      icon={
        <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
        </svg>
      }
    />
  );
}
