import { useState } from "react";
import { Login } from "./components/login";
import { Register } from "./components/register";
import { Onboarding } from "./components/onboarding";
import { Dashboard } from "./components/dashboard";

interface User {
  name: string;
  nickname: string;
  preferences: string[];
  email: string;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [registeredUserData, setRegisteredUserData] = useState<{nick: string, email: string} | null>(null);

  const handleLogin = (email: string, password: string) => {
    // Mock authentication - in real app, this would call an API
    setIsAuthenticated(true);
    
    // Mock check if user is returning with existing profile
    // For demo, we'll assume they're returning user with existing profile
    setUser({
      name: "John Doe", // Would come from API
      nickname: "john_walker",
      preferences: ["rainy", "nature", "social"],
      email: email
    });
  };

  const handleRegister = (nick: string, email: string, password: string) => {
    // Mock registration - in real app, this would call an API
    setIsAuthenticated(true);
    setRegisteredUserData({ nick, email });
    // After registration, user needs to complete onboarding
    setUser(null);
  };

  const handleOnboardingComplete = (userData: any) => {
    setUser({
      name: userData.name,
      nickname: registeredUserData?.nick || userData.nickname,
      preferences: userData.preferences,
      email: registeredUserData?.email || "user@example.com"
    });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowRegister(false);
    setUser(null);
    setRegisteredUserData(null);
  };

  // Show login/register if not authenticated
  if (!isAuthenticated) {
    if (showRegister) {
      return (
        <Register 
          onRegister={handleRegister}
          onSwitchToLogin={() => setShowRegister(false)}
        />
      );
    }
    return (
      <Login 
        onLogin={handleLogin}
        onSwitchToRegister={() => setShowRegister(true)}
      />
    );
  }

  // Show onboarding if authenticated but no user profile (new user after registration)
  if (!user) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  // Show dashboard if authenticated and has user profile
  return <Dashboard user={user} onLogout={handleLogout} />;
}