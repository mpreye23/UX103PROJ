import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Discover() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All", icon: "🎯" },
    { id: "academic", name: "Academic", icon: "📚" },
    { id: "sports", name: "Sports", icon: "⚽" },
    { id: "social", name: "Social", icon: "🎉" },
    { id: "arts", name: "Arts", icon: "🎨" },
    { id: "tech", name: "Tech", icon: "💻" },
    { id: "service", name: "Service", icon: "🤝" }
  ];

  const clubs = [
    {
      id: 1,
      name: "Laurier Business Club",
      category: "academic",
      description: "Connect with business-minded students and industry professionals.",
      members: 245,
      image: "💼",
      bgColor: "from-blue-100 to-blue-200",
      textColor: "text-blue-700",
      joined: false
    },
    {
      id: 2,
      name: "Intramural Soccer",
      category: "sports", 
      description: "Weekly soccer games and tournaments for all skill levels.",
      members: 89,
      image: "⚽",
      bgColor: "from-green-100 to-green-200",
      textColor: "text-green-700",
      joined: true
    },
    {
      id: 3,
      name: "Computer Science Society",
      category: "tech",
      description: "Programming workshops, hackathons, and tech career events.",
      members: 156,
      image: "💻",
      bgColor: "from-purple-100 to-purple-200",
      textColor: "text-purple-700",
      joined: false
    },
    {
      id: 4,
      name: "Drama Club",
      category: "arts",
      description: "Explore theatre through performances, workshops, and productions.",
      members: 67,
      image: "🎭",
      bgColor: "from-pink-100 to-pink-200",
      textColor: "text-pink-700",
      joined: false
    },
    {
      id: 5,
      name: "Student Volunteer Network",
      category: "service",
      description: "Make a difference in the community through volunteer opportunities.",
      members: 134,
      image: "🤝",
      bgColor: "from-orange-100 to-orange-200",
      textColor: "text-orange-700",
      joined: false
    },
    {
      id: 6,
      name: "Gaming Society",
      category: "social",
      description: "Board games, video games, and tournaments with fellow gamers.",
      members: 198,
      image: "🎮",
      bgColor: "from-indigo-100 to-indigo-200",
      textColor: "text-indigo-700",
      joined: false
    },
    {
      id: 7,
      name: "Photography Club",
      category: "arts",
      description: "Capture campus life and improve your photography skills.",
      members: 78,
      image: "📸",
      bgColor: "from-cyan-100 to-cyan-200",
      textColor: "text-cyan-700",
      joined: true
    },
    {
      id: 8,
      name: "Ultimate Frisbee",
      category: "sports",
      description: "Fast-paced, fun sport that builds teamwork and fitness.",
      members: 45,
      image: "🥏",
      bgColor: "from-emerald-100 to-emerald-200",
      textColor: "text-emerald-700",
      joined: false
    }
  ];

  const filteredClubs = clubs.filter(club => {
    const matchesSearch = club.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         club.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || club.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-slate-800">Discover Clubs</h1>
            <Button variant="ghost" size="sm" className="p-2">
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4a2 2 0 100-4m6 2a2 2 0 100 4m0-4a2 2 0 100 4m0-4a2 2 0 100-4" />
              </svg>
            </Button>
          </div>
          
          {/* Search Bar */}
          <div className="relative mb-4">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <Input 
              placeholder="Search clubs..." 
              className="pl-10 pr-4 h-10 bg-slate-50 border-slate-200 rounded-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          {/* Category Filters */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3 h-8 text-xs ${
                  selectedCategory === category.id 
                    ? "bg-hawk-600 hover:bg-hawk-700 text-white" 
                    : "bg-white hover:bg-slate-50 text-slate-600 border-slate-200"
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span>{category.icon}</span>
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="px-4 py-3 bg-white border-b border-slate-100">
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-600">
            {filteredClubs.length} club{filteredClubs.length !== 1 ? 's' : ''} found
          </p>
          <Button variant="ghost" size="sm" className="text-xs text-hawk-600 font-medium">
            Sort by popularity
          </Button>
        </div>
      </div>

      {/* Club Cards */}
      <div className="px-4 py-4 pb-24">
        <div className="space-y-4">
          {filteredClubs.map((club) => (
            <Card key={club.id} className="border-0 shadow-sm overflow-hidden">
              <CardContent className="p-0">
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    {/* Club Icon/Image */}
                    <div className={`w-16 h-16 bg-gradient-to-br ${club.bgColor} rounded-2xl flex items-center justify-center text-2xl flex-shrink-0`}>
                      {club.image}
                    </div>
                    
                    {/* Club Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="font-semibold text-slate-800 text-base leading-tight">
                          {club.name}
                        </h3>
                        {club.joined && (
                          <Badge className="ml-2 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                            Joined
                          </Badge>
                        )}
                      </div>
                      
                      <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                        {club.description}
                      </p>
                      
                      <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                        <span className="flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {club.members} members
                        </span>
                        <Badge 
                          variant="secondary" 
                          className={`text-xs ${club.textColor} bg-opacity-20`}
                        >
                          {categories.find(c => c.id === club.category)?.name}
                        </Badge>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex items-center gap-2">
                        <Button 
                          size="sm" 
                          className={`flex-1 h-8 text-xs font-semibold ${
                            club.joined 
                              ? "bg-emerald-600 hover:bg-emerald-700" 
                              : "bg-hawk-600 hover:bg-hawk-700"
                          }`}
                        >
                          {club.joined ? "View Club" : "Join Club"}
                        </Button>
                        <Button variant="outline" size="sm" className="px-3 h-8">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                          </svg>
                        </Button>
                        <Button variant="outline" size="sm" className="px-3 h-8">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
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
        {filteredClubs.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">No clubs found</h3>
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
            <svg className="w-5 h-5 text-hawk-600 mb-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
            <span className="text-xs text-hawk-600 font-medium">Discover</span>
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
