import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { QrCode, Search, UserPlus, Users, Share } from "lucide-react";
import { Badge } from "./ui/badge";

interface Friend {
  id: string;
  name: string;
  nickname: string;
  preferences: string[];
  lastMeeting?: Date;
  avatar?: string;
}

interface FriendsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  friends: Friend[];
  onAddFriend: (friend: Friend) => void;
}

export function FriendsModal({ open, onOpenChange, friends, onAddFriend }: FriendsModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showQRCode, setShowQRCode] = useState(false);

  const mockQRCode = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0id2hpdGUiLz4KICA8ZyBmaWxsPSJibGFjayI+CiAgICA8cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiLz4KICAgIDxyZWN0IHg9IjEwIiB5PSIxMCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBmaWxsPSJ3aGl0ZSIvPgogICAgPHJlY3QgeD0iMTYwIiB5PSIwIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiLz4KICAgIDxyZWN0IHg9IjE3MCIgeT0iMTAiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0id2hpdGUiLz4KICAgIDxyZWN0IHg9IjAiIHk9IjE2MCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIi8+CiAgICA8cmVjdCB4PSIxMCIgeT0iMTcwIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIGZpbGw9IndoaXRlIi8+CiAgICA8IS0tIE1vcmUgUVIgY29kZSBwYXR0ZXJuIC0tPgogICAgPHJlY3QgeD0iNDAiIHk9IjQwIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiLz4KICAgIDxyZWN0IHg9IjgwIiB5PSI0MCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIi8+CiAgICA8cmVjdCB4PSIxMjAiIHk9IjQwIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiLz4KICA8L2c+Cjwvc3ZnPgo=";

  const searchResults = [
    {
      id: "search1",
      name: "Alex Chen",
      nickname: "alex_hiker",
      preferences: ["sunny", "outdoorsy", "photography", "environmental"],
    },
    {
      id: "search2", 
      name: "Sarah Kim",
      nickname: "sarah_nature",
      preferences: ["rainy", "nature", "environmental", "social"],
    },
  ].filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.nickname.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddFriend = (searchUser: any) => {
    const newFriend: Friend = {
      ...searchUser,
      lastMeeting: undefined,
    };
    onAddFriend(newFriend);
  };

  const getPreferenceColor = (pref: string) => {
    const colors: Record<string, string> = {
      rainy: "bg-blue-100 text-blue-800",
      sunny: "bg-yellow-100 text-yellow-800", 
      cold: "bg-gray-100 text-gray-800",
      outdoorsy: "bg-green-100 text-green-800",
      nature: "bg-emerald-100 text-emerald-800",
      social: "bg-purple-100 text-purple-800",
      environmental: "bg-teal-100 text-teal-800",
    };
    return colors[pref] || "bg-gray-100 text-gray-800";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Friends
          </DialogTitle>
          <DialogDescription>
            Connect with people who share your weather preferences
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="list" className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="list">Friends</TabsTrigger>
            <TabsTrigger value="search">Search</TabsTrigger>
            <TabsTrigger value="qr">QR Code</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="flex-1 overflow-y-auto">
            <div className="space-y-3">
              {friends.map((friend) => (
                <div key={friend.id} className="p-3 border rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback>{friend.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="text-sm">{friend.name}</div>
                      <div className="text-xs text-muted-foreground">@{friend.nickname}</div>
                      {friend.lastMeeting && (
                        <div className="text-xs text-muted-foreground">
                          Last met: {friend.lastMeeting.toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {friend.preferences.slice(0, 3).map((pref) => (
                      <Badge key={pref} variant="secondary" className={`text-xs ${getPreferenceColor(pref)}`}>
                        {pref}
                      </Badge>
                    ))}
                    {friend.preferences.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{friend.preferences.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="search" className="flex-1 overflow-hidden flex flex-col">
            <div className="space-y-3">
              <div>
                <Label htmlFor="search">Search by name or nickname</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="search"
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-3">
                {searchQuery && searchResults.map((user) => (
                  <div key={user.id} className="p-3 border rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="text-sm">{user.name}</div>
                        <div className="text-xs text-muted-foreground">@{user.nickname}</div>
                      </div>
                      <Button size="sm" onClick={() => handleAddFriend(user)}>
                        <UserPlus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {user.preferences.slice(0, 3).map((pref) => (
                        <Badge key={pref} variant="secondary" className={`text-xs ${getPreferenceColor(pref)}`}>
                          {pref}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
                
                {searchQuery && searchResults.length === 0 && (
                  <div className="text-center text-muted-foreground py-8">
                    No users found matching "{searchQuery}"
                  </div>
                )}
                
                {!searchQuery && (
                  <div className="text-center text-muted-foreground py-8">
                    Enter a name or nickname to search for friends
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="qr" className="flex-1">
            <div className="text-center space-y-4">
              {!showQRCode ? (
                <>
                  <div className="p-8">
                    <QrCode className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <p className="text-sm text-muted-foreground mb-4">
                      Share your QR code with friends to instantly connect
                    </p>
                    <Button onClick={() => setShowQRCode(true)}>
                      Generate My QR Code
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-4 bg-white rounded-lg border mx-4">
                    <img 
                      src={mockQRCode} 
                      alt="QR Code" 
                      className="w-32 h-32 mx-auto"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground px-4">
                    Have your friend scan this code to add you instantly
                  </p>
                  <div className="flex gap-2 justify-center">
                    <Button variant="outline" size="sm">
                      <Share className="w-4 h-4 mr-1" />
                      Share
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setShowQRCode(false)}>
                      Hide
                    </Button>
                  </div>
                </>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}