import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Bell, CloudRain, Users, QrCode, Settings, Plus, MapPin, Thermometer } from "lucide-react";
import { FriendsModal } from "./friends-modal";
import { ProfileModal } from "./profile-modal";
import { NotificationCenter } from "./notification-center";

interface User {
  name: string;
  nickname: string;
  preferences: string[];
}

interface Friend {
  id: string;
  name: string;
  nickname: string;
  preferences: string[];
  lastMeeting?: Date;
  avatar?: string;
}

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const mockWeather = {
  condition: "Rainy",
  temperature: "16°C",
  location: "San Francisco, CA",
  icon: CloudRain,
  description: "Light rain with gentle breeze"
};

const mockFriends: Friend[] = [
  {
    id: "1",
    name: "Matvey",
    nickname: "matvey_rain",
    preferences: ["rainy", "cold", "nature", "photography"],
    lastMeeting: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000) // 10 days ago
  },
  {
    id: "2", 
    name: "Vanya",
    nickname: "vanya_walker",
    preferences: ["rainy", "social", "outdoorsy", "environmental"],
    lastMeeting: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) // 5 days ago
  }
];

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [showFriends, setShowFriends] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [friends, setFriends] = useState<Friend[]>(mockFriends);
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      message: "It's raining today! You and Matvey both love rainy weather.",
      friend: "Matvey",
      time: "2 hours ago",
      type: "weather_match"
    },
    {
      id: "2", 
      message: "Climate tip: Walking instead of driving for short trips reduces CO2 emissions by 67%",
      time: "1 day ago",
      type: "climate_tip"
    }
  ]);

  const WeatherIcon = mockWeather.icon;

  // Find matching friends based on current weather
  const getWeatherMatches = () => {
    const currentWeatherPrefs = ["rainy"]; // Based on current weather
    return friends.filter(friend => 
      friend.preferences.some(pref => currentWeatherPrefs.includes(pref)) &&
      user.preferences.some(pref => currentWeatherPrefs.includes(pref))
    );
  };

  const weatherMatches = getWeatherMatches();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b p-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div>
            <h1 className="text-xl">Hello, {user.name}! 👋</h1>
            <p className="text-sm text-muted-foreground">Ready for a walk?</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setShowNotifications(true)}
              className="relative"
            >
              <Bell className="w-5 h-5" />
              {notifications.length > 0 && (
                <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-xs p-0">
                  {notifications.length}
                </Badge>
              )}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setShowProfile(true)}>
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 max-w-md mx-auto space-y-4">
        {/* Weather Card */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Current Weather</CardTitle>
              <WeatherIcon className="w-6 h-6 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-gray-500" />
                <span className="text-2xl">{mockWeather.temperature}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {mockWeather.location}
                </p>
                <p className="text-sm">{mockWeather.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weather Matches */}
        {weatherMatches.length > 0 && (
          <Card className="border-blue-200 bg-blue-50/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <CloudRain className="w-5 h-5 text-blue-500" />
                Weather Matches
              </CardTitle>
              <CardDescription>
                Friends who also love this weather!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {weatherMatches.map((friend) => (
                  <div key={friend.id} className="flex items-center gap-3 p-2 bg-white rounded-lg">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback>{friend.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm">{friend.name}</p>
                      <p className="text-xs text-muted-foreground">@{friend.nickname}</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Invite
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Friends Section */}
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="w-5 h-5 text-green-500" />
                Friends ({friends.length})
              </CardTitle>
              <Button size="sm" onClick={() => setShowFriends(true)}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              {friends.slice(0, 4).map((friend) => (
                <div key={friend.id} className="p-2 bg-accent rounded-lg text-center">
                  <Avatar className="w-8 h-8 mx-auto mb-1">
                    <AvatarFallback className="text-xs">{friend.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <p className="text-xs truncate">{friend.name}</p>
                </div>
              ))}
            </div>
            {friends.length > 4 && (
              <Button variant="ghost" size="sm" className="w-full mt-2" onClick={() => setShowFriends(true)}>
                View all friends
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Climate Impact */}
        <Card className="border-green-200 bg-green-50/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              🌱 Your Climate Impact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl text-green-600">12.5</div>
                <div className="text-xs text-muted-foreground">km walked this week</div>
              </div>
              <div>
                <div className="text-2xl text-green-600">3.2</div>
                <div className="text-xs text-muted-foreground">kg CO₂ saved</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button 
            variant="outline" 
            className="h-16 flex-col gap-1"
            onClick={() => setShowFriends(true)}
          >
            <QrCode className="w-5 h-5" />
            <span className="text-xs">Add Friend</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-16 flex-col gap-1"
          >
            <MapPin className="w-5 h-5" />
            <span className="text-xs">Find Walks</span>
          </Button>
        </div>
      </div>

      {/* Modals */}
      <FriendsModal 
        open={showFriends} 
        onOpenChange={setShowFriends}
        friends={friends}
        onAddFriend={(friend) => setFriends(prev => [...prev, friend])}
      />
      
      <ProfileModal 
        open={showProfile}
        onOpenChange={setShowProfile}
        user={user}
        onLogout={onLogout}
      />

      <NotificationCenter
        open={showNotifications}
        onOpenChange={setShowNotifications}
        notifications={notifications}
        onClearNotification={(id) => 
          setNotifications(prev => prev.filter(n => n.id !== id))
        }
      />
    </div>
  );
}