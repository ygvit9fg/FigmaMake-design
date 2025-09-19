import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Bell, CloudRain, Globe, Users, X, MessageCircle } from "lucide-react";

interface Notification {
  id: string;
  message: string;
  friend?: string;
  time: string;
  type: "weather_match" | "climate_tip" | "friend_request" | "achievement";
}

interface NotificationCenterProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  notifications: Notification[];
  onClearNotification: (id: string) => void;
}

const getNotificationIcon = (type: string) => {
  switch (type) {
    case "weather_match":
      return <CloudRain className="w-4 h-4 text-blue-500" />;
    case "climate_tip":
      return <Globe className="w-4 h-4 text-green-500" />;
    case "friend_request":
      return <Users className="w-4 h-4 text-purple-500" />;
    case "achievement":
      return <span className="text-sm">🏆</span>;
    default:
      return <Bell className="w-4 h-4 text-gray-500" />;
  }
};

const getNotificationColor = (type: string) => {
  switch (type) {
    case "weather_match":
      return "bg-blue-50 border-blue-200";
    case "climate_tip":
      return "bg-green-50 border-green-200";
    case "friend_request":
      return "bg-purple-50 border-purple-200";
    case "achievement":
      return "bg-yellow-50 border-yellow-200";
    default:
      return "bg-gray-50 border-gray-200";
  }
};

export function NotificationCenter({ open, onOpenChange, notifications, onClearNotification }: NotificationCenterProps) {
  const mockNotifications: Notification[] = [
    ...notifications,
    {
      id: "3",
      message: "Vanya is ready for a walk! Perfect weather for both of you.",
      friend: "Vanya", 
      time: "30 minutes ago",
      type: "weather_match"
    },
    {
      id: "4",
      message: "Achievement unlocked: Climate Champion! You've saved 10kg of CO₂",
      time: "2 days ago", 
      type: "achievement"
    },
    {
      id: "5",
      message: "Did you know? Taking public transport instead of driving reduces emissions by 45%",
      time: "3 days ago",
      type: "climate_tip"
    }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications
          </DialogTitle>
          <DialogDescription>
            Stay updated on weather matches and climate tips
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-1 -mx-6 px-6">
          <div className="space-y-3">
            {mockNotifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`p-3 rounded-lg border ${getNotificationColor(notification.type)}`}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex-shrink-0">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">{notification.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{notification.time}</span>
                      {notification.friend && (
                        <Badge variant="secondary" className="text-xs">
                          {notification.friend}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm" 
                    className="h-6 w-6 p-0 flex-shrink-0"
                    onClick={() => onClearNotification(notification.id)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>

                {/* Action buttons for certain notification types */}
                {notification.type === "weather_match" && notification.friend && (
                  <div className="mt-2 flex gap-2">
                    <Button size="sm" variant="outline" className="h-7 text-xs">
                      <MessageCircle className="w-3 h-3 mr-1" />
                      Message
                    </Button>
                    <Button size="sm" className="h-7 text-xs">
                      Invite to Walk
                    </Button>
                  </div>
                )}

                {notification.type === "climate_tip" && (
                  <div className="mt-2">
                    <Button size="sm" variant="outline" className="h-7 text-xs">
                      Learn More
                    </Button>
                  </div>
                )}
              </div>
            ))}

            {mockNotifications.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Bell className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No notifications yet</p>
                <p className="text-sm">We'll notify you about weather matches and climate tips</p>
              </div>
            )}
          </div>
        </ScrollArea>

        {mockNotifications.length > 0 && (
          <div className="pt-3 border-t">
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full"
              onClick={() => mockNotifications.forEach(n => onClearNotification(n.id))}
            >
              Clear All
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}