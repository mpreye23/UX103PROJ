import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Events() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filters = [
    { id: "all", name: "All", icon: "📅" },
    { id: "today", name: "Today", icon: "⏰" },
    { id: "week", name: "This Week", icon: "📆" },
    { id: "rsvp", name: "My RSVPs", icon: "✅" }
  ];

  const events = [
    {
      id: 1,
      title: "Business Networking Night",
      club: "Laurier Business Club",
      date: "Today",
      time: "7:00 PM - 9:00 PM",
      location: "Schlegel Centre, Room 1010",
      attendees: 45,
      maxAttendees: 60,
      category: "networking",
      image: "🤝",
      bgColor: "from-blue-100 to-blue-200",
      rsvp: false,
      description: "Connect with business students and industry professionals over appetizers and drinks."
    },
    {
      id: 2,
      title: "Study Group: Calculus II",
      club: "Math & Stats Society",
      date: "Tomorrow",
      time: "2:00 PM - 4:00 PM",
      location: "Library, Group Study Room 5",
      attendees: 12,
      maxAttendees: 15,
      category: "academic",
      image: "📚",
      bgColor: "from-green-100 to-green-200",
      rsvp: true,
      description: "Collaborative study session for Calculus II midterm preparation."
    },
    {
      id: 3,
      title: "Intramural Soccer Tryouts",
      club: "Recreation & Athletics",
      date: "Friday",
      time: "4:00 PM - 6:00 PM",
      location: "University Stadium",
      attendees: 28,
      maxAttendees: 40,
      category: "sports",
      image: "⚽",
      bgColor: "from-orange-100 to-orange-200",
      rsvp: false,
      description: "Open tryouts for the intramural soccer league. All skill levels welcome!"
    },
    {
      id: 4,
      title: "Spring Musical Auditions",
      club: "Drama Club",
      date: "Monday",
      time: "6:00 PM - 8:00 PM",
      location: "Theatre Auditorium",
      attendees: 23,
      maxAttendees: 50,
      category: "arts",
      image: "🎭",
      bgColor: "from-pink-100 to-pink-200",
      rsvp: true,
      description: "Auditions for our spring production. Prepare a 1-minute monologue or song."
    },
    {
      id: 5,
      title: "Hackathon 2024",
      club: "Computer Science Society",
      date: "Saturday",
      time: "9:00 AM - 9:00 PM",
      location: "Science Building, Labs 1-4",
      attendees: 67,
      maxAttendees: 80,
      category: "tech",
      image: "💻",
      bgColor: "from-purple-100 to-purple-200",
      rsvp: false,
      description: "12-hour coding competition with prizes and mentorship from industry professionals."
    },
    {
      id: 6,
      title: "Game Night Social",
      club: "Gaming Society",
      date: "Sunday",
      time: "7:00 PM - 11:00 PM",
      location: "Student Union Building",
      attendees: 34,
      maxAttendees: 50,
      category: "social",
      image: "🎮",
      bgColor: "from-indigo-100 to-indigo-200",
      rsvp: false,
      description: "Board games, video games, and snacks! Bring your favorite games to share."
    }
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.club.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesFilter = true;
    if (selectedFilter === "today") {
      matchesFilter = event.date === "Today";
    } else if (selectedFilter === "week") {
      matchesFilter = ["Today", "Tomorrow", "Friday", "Saturday", "Sunday", "Monday"].includes(event.date);
    } else if (selectedFilter === "rsvp") {
      matchesFilter = event.rsvp;
    }
    
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (attendees: number, maxAttendees: number) => {
    const percentage = (attendees / maxAttendees) * 100;
    if (percentage >= 90) return "text-red-600 bg-red-50";
    if (percentage >= 70) return "text-orange-600 bg-orange-50";
    return "text-green-600 bg-green-50";
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-slate-800">Events</h1>
            <Button variant="ghost" size="sm" className="p-2">
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </Button>
          </div>
          
          {/* Search Bar */}
          <div className="relative mb-4">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <Input 
              placeholder="Search events..." 
              className="pl-10 pr-4 h-10 bg-slate-50 border-slate-200 rounded-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          {/* Filter Buttons */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {filters.map((filter) => (
              <Button
                key={filter.id}
                variant={selectedFilter === filter.id ? "default" : "outline"}
                size="sm"
                className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3 h-8 text-xs ${
                  selectedFilter === filter.id 
                    ? "bg-hawk-600 hover:bg-hawk-700 text-white" 
                    : "bg-white hover:bg-slate-50 text-slate-600 border-slate-200"
                }`}
                onClick={() => setSelectedFilter(filter.id)}
              >
                <span>{filter.icon}</span>
                {filter.name}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="px-4 py-3 bg-white border-b border-slate-100">
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-600">
            {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} found
          </p>
          <Button variant="ghost" size="sm" className="text-xs text-hawk-600 font-medium">
            Sort by date
          </Button>
        </div>
      </div>

      {/* Event Cards */}
      <div className="px-4 py-4 pb-24">
        <div className="space-y-4">
          {filteredEvents.map((event) => (
            <Card key={event.id} className="border-0 shadow-sm overflow-hidden">
              <CardContent className="p-0">
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    {/* Event Icon */}
                    <div className={`w-16 h-16 bg-gradient-to-br ${event.bgColor} rounded-2xl flex items-center justify-center text-2xl flex-shrink-0`}>
                      {event.image}
                    </div>
                    
                    {/* Event Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="font-semibold text-slate-800 text-base leading-tight">
                          {event.title}
                        </h3>
                        {event.rsvp && (
                          <Badge className="ml-2 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                            RSVP'd
                          </Badge>
                        )}
                      </div>
                      
                      <p className="text-sm text-hawk-600 font-medium mb-1">{event.club}</p>
                      
                      <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                        {event.description}
                      </p>
                      
                      {/* Event Details */}
                      <div className="space-y-2 mb-3">
                        <div className="flex items-center gap-4 text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                            </svg>
                            {event.date} • {event.time}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            {event.location}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-slate-500">
                            {event.attendees}/{event.maxAttendees} attending
                          </span>
                          <Badge 
                            className={`text-xs px-2 py-1 ${getStatusColor(event.attendees, event.maxAttendees)}`}
                          >
                            {event.attendees >= event.maxAttendees ? "Full" : 
                             event.attendees >= event.maxAttendees * 0.9 ? "Almost Full" : 
                             "Available"}
                          </Badge>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex items-center gap-2">
                        <Button 
                          size="sm" 
                          className={`flex-1 h-8 text-xs font-semibold ${
                            event.rsvp 
                              ? "bg-emerald-600 hover:bg-emerald-700" 
                              : event.attendees >= event.maxAttendees
                              ? "bg-slate-400 cursor-not-allowed"
                              : "bg-hawk-600 hover:bg-hawk-700"
                          }`}
                          disabled={event.attendees >= event.maxAttendees && !event.rsvp}
                        >
                          {event.rsvp ? "Update RSVP" : 
                           event.attendees >= event.maxAttendees ? "Full" : "RSVP"}
                        </Button>
                        <Button variant="outline" size="sm" className="px-3 h-8">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                          </svg>
                        </Button>
                        <Button variant="outline" size="sm" className="px-3 h-8">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">No events found</h3>
            <p className="text-sm text-slate-600">Try adjusting your search or filters</p>
          </div>
        )}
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
            <svg className="w-5 h-5 text-hawk-600 mb-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
            <span className="text-xs text-hawk-600 font-medium">Events</span>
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
