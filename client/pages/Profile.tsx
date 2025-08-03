import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

export default function Profile() {
  const userInfo = {
    name: "Alex Chen",
    year: "3rd Year",
    program: "Business Administration",
    email: "alex.chen@mylaurier.ca",
    joinedDate: "September 2022",
    avatar: "👤"
  };

  const joinedClubs = [
    {
      id: 1,
      name: "Laurier Business Club",
      role: "Member",
      joinDate: "Sep 2023",
      image: "💼",
      bgColor: "from-blue-100 to-blue-200",
      active: true
    },
    {
      id: 2,
      name: "Photography Society",
      role: "Vice President",
      joinDate: "Jan 2023",
      image: "📸",
      bgColor: "from-cyan-100 to-cyan-200",
      active: true
    },
    {
      id: 3,
      name: "Intramural Soccer",
      role: "Team Captain",
      joinDate: "Sep 2022",
      image: "⚽",
      bgColor: "from-green-100 to-green-200",
      active: true
    },
    {
      id: 4,
      name: "Drama Club",
      role: "Member",
      joinDate: "Feb 2023",
      image: "🎭",
      bgColor: "from-pink-100 to-pink-200",
      active: false
    }
  ];

  const upcomingRSVPs = [
    {
      id: 1,
      title: "Business Networking Night",
      club: "Laurier Business Club",
      date: "Today 7:00 PM",
      image: "🤝"
    },
    {
      id: 2,
      title: "Spring Musical Auditions",
      club: "Drama Club",
      date: "Monday 6:00 PM",
      image: "🎭"
    }
  ];

  const interests = [
    "Business", "Photography", "Sports", "Theatre", "Networking", "Leadership"
  ];

  const stats = {
    clubsJoined: joinedClubs.filter(club => club.active).length,
    eventsAttended: 23,
    upcomingEvents: upcomingRSVPs.length
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-slate-800">Profile</h1>
            <Button variant="ghost" size="sm" className="p-2">
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 pb-24">
        {/* User Info Section */}
        <Card className="border-0 shadow-sm mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-20 bg-gradient-to-br from-hawk-500 to-hawk-600 rounded-full flex items-center justify-center text-3xl text-white">
                {userInfo.avatar}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-slate-800">{userInfo.name}</h2>
                <p className="text-slate-600">{userInfo.year} • {userInfo.program}</p>
                <p className="text-sm text-slate-500">{userInfo.email}</p>
              </div>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 py-4 border-t border-slate-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-hawk-600">{stats.clubsJoined}</div>
                <div className="text-xs text-slate-500">Active Clubs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gold-600">{stats.eventsAttended}</div>
                <div className="text-xs text-slate-500">Events Attended</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">{stats.upcomingEvents}</div>
                <div className="text-xs text-slate-500">Upcoming RSVPs</div>
              </div>
            </div>

            <Button className="w-full mt-4 bg-hawk-600 hover:bg-hawk-700">
              Edit Profile
            </Button>
          </CardContent>
        </Card>

        {/* Upcoming RSVPs */}
        {upcomingRSVPs.length > 0 && (
          <Card className="border-0 shadow-sm mb-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-slate-800 flex items-center gap-2">
                <svg className="w-5 h-5 text-hawk-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Upcoming Events
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingRSVPs.map((event) => (
                <div key={event.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <div className="w-10 h-10 bg-gradient-to-br from-gold-100 to-gold-200 rounded-lg flex items-center justify-center text-lg">
                    {event.image}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-800 text-sm">{event.title}</h4>
                    <p className="text-xs text-slate-600">{event.club}</p>
                    <p className="text-xs text-hawk-600">{event.date}</p>
                  </div>
                  <Button variant="outline" size="sm" className="text-xs">
                    Manage
                  </Button>
                </div>
              ))}
              <Button asChild variant="ghost" className="w-full text-hawk-600 hover:text-hawk-700">
                <Link to="/events">View All Events</Link>
              </Button>
            </CardContent>
          </Card>
        )}

        {/* My Clubs */}
        <Card className="border-0 shadow-sm mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-slate-800 flex items-center gap-2">
              <svg className="w-5 h-5 text-hawk-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              My Clubs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {joinedClubs.map((club) => (
              <div key={club.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                <div className={`w-12 h-12 bg-gradient-to-br ${club.bgColor} rounded-lg flex items-center justify-center text-lg`}>
                  {club.image}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-slate-800 text-sm">{club.name}</h4>
                    {!club.active && (
                      <Badge variant="secondary" className="text-xs bg-slate-200 text-slate-600">
                        Inactive
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-hawk-600 font-medium">{club.role}</p>
                  <p className="text-xs text-slate-500">Joined {club.joinDate}</p>
                </div>
                <Button variant="outline" size="sm" className="text-xs">
                  {club.active ? "View" : "Rejoin"}
                </Button>
              </div>
            ))}
            <Button asChild variant="ghost" className="w-full text-hawk-600 hover:text-hawk-700">
              <Link to="/discover">Discover More Clubs</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Interests */}
        <Card className="border-0 shadow-sm mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-slate-800 flex items-center gap-2">
              <svg className="w-5 h-5 text-hawk-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              My Interests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              {interests.map((interest, index) => (
                <Badge key={index} variant="secondary" className="bg-hawk-100 text-hawk-700 hover:bg-hawk-200">
                  {interest}
                </Badge>
              ))}
            </div>
            <Button variant="outline" className="w-full">
              Update Interests
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border-0 shadow-sm mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-slate-800">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start h-12">
              <svg className="w-5 h-5 mr-3 text-hawk-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.828 7l2.829 2.829A4 4 0 1011.314 7H4.828zM4.828 7L2 4.172A1 1 0 011.172 3l5.656 5.657" />
              </svg>
              Manage RSVP Notifications
            </Button>
            
            <Button variant="outline" className="w-full justify-start h-12">
              <svg className="w-5 h-5 mr-3 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Privacy Settings
            </Button>
            
            <Button variant="outline" className="w-full justify-start h-12">
              <svg className="w-5 h-5 mr-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
              Share Profile
            </Button>
            
            <Button variant="outline" className="w-full justify-start h-12">
              <svg className="w-5 h-5 mr-3 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              Help & Support
            </Button>
          </CardContent>
        </Card>

        {/* Sign Out */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <Button variant="ghost" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 h-12">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign Out
            </Button>
          </CardContent>
        </Card>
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
            <svg className="w-5 h-5 text-hawk-600 mb-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            <span className="text-xs text-hawk-600 font-medium">Profile</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
