import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Settings, LogOut, User, Globe, Award } from "lucide-react";

interface User {
  name: string;
  nickname: string;
  preferences: string[];
}

interface ProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User;
  onLogout: () => void;
}

const preferenceLabels: Record<string, string> = {
  rainy: "Loves rainy weather",
  sunny: "Prefers sunny days", 
  cold: "Enjoys cold weather",
  cloudy: "Likes cloudy skies",
  windy: "Enjoys windy conditions",
  outdoorsy: "Very outdoorsy person",
  nature: "Nature lover",
  social: "Social and outgoing",
  photography: "Enjoys photography",
  environmental: "Environmentally conscious",
};

const getPreferenceColor = (pref: string) => {
  const colors: Record<string, string> = {
    rainy: "bg-blue-100 text-blue-800",
    sunny: "bg-yellow-100 text-yellow-800", 
    cold: "bg-gray-100 text-gray-800",
    cloudy: "bg-slate-100 text-slate-800",
    windy: "bg-cyan-100 text-cyan-800",
    outdoorsy: "bg-green-100 text-green-800",
    nature: "bg-emerald-100 text-emerald-800",
    social: "bg-purple-100 text-purple-800",
    photography: "bg-pink-100 text-pink-800",
    environmental: "bg-teal-100 text-teal-800",
  };
  return colors[pref] || "bg-gray-100 text-gray-800";
};

export function ProfileModal({ open, onOpenChange, user, onLogout }: ProfileModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Profile
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* User Info */}
          <div className="text-center">
            <Avatar className="w-20 h-20 mx-auto mb-3">
              <AvatarFallback className="text-xl">
                {user.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <h3 className="text-lg">{user.name}</h3>
            <p className="text-sm text-muted-foreground">@{user.nickname}</p>
          </div>

          <Separator />

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl text-blue-600">5</div>
              <div className="text-xs text-muted-foreground">Friends</div>
            </div>
            <div>
              <div className="text-2xl text-green-600">47</div>
              <div className="text-xs text-muted-foreground">Walks</div>
            </div>
            <div>
              <div className="text-2xl text-purple-600">12</div>
              <div className="text-xs text-muted-foreground">Climate Actions</div>
            </div>
          </div>

          <Separator />

          {/* Preferences */}
          <div>
            <h4 className="text-sm mb-3 flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Your Preferences
            </h4>
            <div className="flex flex-wrap gap-2">
              {user.preferences.map((pref) => (
                <Badge key={pref} variant="secondary" className={getPreferenceColor(pref)}>
                  {preferenceLabels[pref] || pref}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          {/* Climate Impact */}
          <div>
            <h4 className="text-sm mb-3 flex items-center gap-2">
              <Globe className="w-4 h-4 text-green-500" />
              Climate Impact
            </h4>
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-green-600">42.3 km</div>
                  <div className="text-xs text-muted-foreground">Total walked</div>
                </div>
                <div>
                  <div className="text-green-600">11.2 kg</div>
                  <div className="text-xs text-muted-foreground">CO₂ saved</div>
                </div>
              </div>
              <div className="mt-2 p-2 bg-green-100 rounded text-xs text-green-800">
                🌱 You've saved the equivalent of 2.3 tree saplings this month!
              </div>
            </div>
          </div>

          <Separator />

          {/* Achievements */}  
          <div>
            <h4 className="text-sm mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-500" />
              Recent Achievements
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 p-2 bg-yellow-50 rounded-lg">
                <span className="text-lg">🌧️</span>
                <div className="text-xs">
                  <div className="text-yellow-800">Rain Walker</div>
                  <div className="text-yellow-600">Walked in 5 rainy days</div>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg">
                <span className="text-lg">👥</span>
                <div className="text-xs">
                  <div className="text-blue-800">Social Butterfly</div>
                  <div className="text-blue-600">Added 5 friends</div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              <Settings className="w-4 h-4 mr-2" />
              Edit Preferences
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start text-destructive hover:text-destructive"
              onClick={onLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}