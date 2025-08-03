import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

export default function Home() {
  const mockEvents = [
    {
      id: 1,
      title: "Business Club Networking Night",
      club: "Laurier Business Club",
      time: "Today 7:00 PM",
      location: "BA Building, Room 201",
      type: "networking",
      attendees: 45,
      image: "🤝"
    },
    {
      id: 2,
      title: "Computer Science Study Group",
      club: "CS Society",
      time: "Tomorrow 2:00 PM",
      location: "Library, Group Study Room 5",
      type: "academic",
      attendees: 12,
      image: "💻"
    },
    {
      id: 3,
      title: "Intramural Soccer Tryouts",
      club: "Recreation & Athletics",
      time: "Friday 4:00 PM",
      location: "University Stadium",
      type: "sports",
      attendees: 28,
      image: "⚽"
    }
  ];

  const mockPosts = [
    {
      id: 1,
      club: "Drama Club",
      content: "Auditions for our spring production are now open! 🎭 We're looking for passionate actors to join our talented cast.",
      time: "2h ago",
      likes: 23,
      image: "🎭"
    },
    {
      id: 2,
      club: "Photography Society",
      content: "Check out the amazing shots from our campus photo walk this weekend! 📸 Next walk is scheduled for Sunday.",
      time: "4h ago",
      likes: 37,
      image: "📸"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-slate-800">Hello Alex</h1>
              <p className="text-sm text-slate-500">What's happening today?</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="p-2">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.828 7l2.829 2.829A4 4 0 1011.314 7H4.828zM4.828 7L2 4.172A1 1 0 011.172 3l5.656 5.657" />
                </svg>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 pb-24">
        {/* Upcoming Events Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-800">Upcoming Events</h2>
            <Link to="/events" className="text-sm text-hawk-600 font-medium">
              See all
            </Link>
          </div>
          
          <div className="space-y-3">
            {mockEvents.map((event) => (
              <Card key={event.id} className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-hawk-100 to-hawk-200 rounded-xl flex items-center justify-center text-xl">
                      {event.image}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="font-semibold text-slate-800 text-sm leading-tight">
                          {event.title}
                        </h3>
                        <Badge 
                          variant="secondary" 
                          className={`ml-2 text-xs ${
                            event.type === 'networking' ? 'bg-blue-100 text-blue-700' :
                            event.type === 'academic' ? 'bg-green-100 text-green-700' :
                            'bg-orange-100 text-orange-700'
                          }`}
                        >
                          {event.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-600 mb-2">{event.club}</p>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                          </svg>
                          {event.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                          </svg>
                          {event.location}
                        </span>
                        <span>{event.attendees} going</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <Button size="sm" className="flex-1 bg-hawk-600 hover:bg-hawk-700 h-8 text-xs">
                      RSVP
                    </Button>
                    <Button variant="outline" size="sm" className="px-3 h-8">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Club Posts Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-800">Recent Posts</h2>
            <Link to="/feed" className="text-sm text-hawk-600 font-medium">
              See all
            </Link>
          </div>
          
          <div className="space-y-4">
            {mockPosts.map((post) => (
              <Card key={post.id} className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-gold-100 to-gold-200 rounded-full flex items-center justify-center text-lg">
                      {post.image}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-slate-800 text-sm">{post.club}</h3>
                        <span className="text-xs text-slate-500">•</span>
                        <span className="text-xs text-slate-500">{post.time}</span>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed mb-3">
                        {post.content}
                      </p>
                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-1 text-xs text-slate-500 hover:text-hawk-600">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                          {post.likes}
                        </button>
                        <button className="flex items-center gap-1 text-xs text-slate-500 hover:text-hawk-600">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                          Comment
                        </button>
                        <button className="flex items-center gap-1 text-xs text-slate-500 hover:text-hawk-600">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                          </svg>
                          Share
                        </button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              asChild
              variant="outline" 
              className="h-16 flex-col gap-1 border-2 border-dashed border-slate-300 hover:border-hawk-300 hover:bg-hawk-50"
            >
              <Link to="/discover">
                <svg className="w-6 h-6 text-hawk-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="text-xs font-medium">Find Clubs</span>
              </Link>
            </Button>
            <Button 
              asChild
              variant="outline" 
              className="h-16 flex-col gap-1 border-2 border-dashed border-slate-300 hover:border-gold-300 hover:bg-gold-50"
            >
              <Link to="/events">
                <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-xs font-medium">Browse Events</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200">
        <div className="grid grid-cols-4 py-2">
          <Link to="/home" className="flex flex-col items-center py-2 px-4">
            <svg className="w-5 h-5 text-hawk-600 mb-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            <span className="text-xs text-hawk-600 font-medium">Home</span>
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
