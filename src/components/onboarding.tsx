import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Cloud, Snowflake, Sun, CloudRain, Wind, Mountain, Trees, Users, Camera, Globe } from "lucide-react";

interface OnboardingProps {
  onComplete: (userData: any) => void;
}

const personalityOptions = [
  { id: "rainy", label: "Loves rainy weather", icon: CloudRain },
  { id: "sunny", label: "Prefers sunny days", icon: Sun },
  { id: "cold", label: "Enjoys cold weather", icon: Snowflake },
  { id: "cloudy", label: "Likes cloudy skies", icon: Cloud },
  { id: "windy", label: "Enjoys windy conditions", icon: Wind },
  { id: "outdoorsy", label: "Very outdoorsy person", icon: Mountain },
  { id: "nature", label: "Nature lover", icon: Trees },
  { id: "social", label: "Social and outgoing", icon: Users },
  { id: "photography", label: "Enjoys photography", icon: Camera },
  { id: "environmental", label: "Environmentally conscious", icon: Globe },
];

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState({
    name: "",
    preferences: [] as string[],
  });

  const handlePreferenceChange = (prefId: string, checked: boolean) => {
    setUserData(prev => ({
      ...prev,
      preferences: checked 
        ? [...prev.preferences, prefId]
        : prev.preferences.filter(p => p !== prefId)
    }));
  };

  const handleComplete = () => {
    onComplete(userData);
  };

  if (step === 1) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
              <Mountain className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl">Almost there!</CardTitle>
            <p className="text-muted-foreground">
              Let's set up your profile to find the perfect walking companions
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name"
                value={userData.name}
                onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter your full name"
              />
            </div>
            <Button 
              onClick={() => setStep(2)} 
              className="w-full"
              disabled={!userData.name}
            >
              Continue
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4 flex items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Tell us about yourself</CardTitle>
          <p className="text-muted-foreground">
            Select what describes your personality and preferences
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            {personalityOptions.map((option) => {
              const Icon = option.icon;
              return (
                <div key={option.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent">
                  <Checkbox
                    id={option.id}
                    checked={userData.preferences.includes(option.id)}
                    onCheckedChange={(checked) => 
                      handlePreferenceChange(option.id, checked as boolean)
                    }
                  />
                  <Icon className="w-5 h-5 text-blue-500" />
                  <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                    {option.label}
                  </Label>
                </div>
              );
            })}
          </div>
          <Button 
            onClick={handleComplete}
            className="w-full"
            disabled={userData.preferences.length === 0}
          >
            Complete Setup
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}