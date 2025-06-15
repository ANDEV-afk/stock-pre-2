import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Palette,
  Database,
  Download,
  Trash2,
  Save,
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Globe,
  Moon,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import { cn } from "@/lib/utils";

const Settings = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("profile");
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    priceAlerts: true,
    newsUpdates: true,
    marketUpdates: false,
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    shareAnalytics: false,
    marketingEmails: true,
    thirdPartySharing: false,
  });

  const [profile, setProfile] = useState({
    firstName: user?.firstName || "Demo",
    lastName: user?.lastName || "User",
    email: user?.email || "demo@stockvision.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    timezone: "America/Los_Angeles",
    dateFormat: "MM/DD/YYYY",
    currency: "USD",
  });

  const handleSaveProfile = () => {
    // In a real app, this would save to backend
    console.log("Saving profile:", profile);
    // Show success notification
  };

  const handleExportData = () => {
    // Generate and download user data
    const data = {
      profile,
      settings: { notifications, privacy },
      exportDate: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "stockvision-data-export.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteAccount = () => {
    if (
      window.confirm(
        "Are you sure you want to delete your account? This action cannot be undone.",
      )
    ) {
      // In a real app, this would call delete API
      console.log("Account deletion requested");
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyber-black via-cyber-dark to-cyber-black">
      <Navigation />

      <div className="pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center space-x-4 mb-6">
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="text-white/80 hover:text-white hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-3 bg-cyber-blue/20 rounded-xl">
                <SettingsIcon className="h-8 w-8 text-cyber-blue" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Settings</h1>
                <p className="text-cyber-blue/80">
                  Manage your account and preferences
                </p>
              </div>
            </div>
          </motion.div>

          {/* Settings Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="bg-white/10 border border-cyber-blue/20 mb-8 grid grid-cols-4">
                <TabsTrigger
                  value="profile"
                  className="data-[state=active]:bg-cyber-blue data-[state=active]:text-white"
                >
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </TabsTrigger>
                <TabsTrigger
                  value="notifications"
                  className="data-[state=active]:bg-cyber-green data-[state=active]:text-white"
                >
                  <Bell className="h-4 w-4 mr-2" />
                  Notifications
                </TabsTrigger>
                <TabsTrigger
                  value="privacy"
                  className="data-[state=active]:bg-cyber-purple data-[state=active]:text-white"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Privacy
                </TabsTrigger>
                <TabsTrigger
                  value="appearance"
                  className="data-[state=active]:bg-cyber-yellow data-[state=active]:text-white"
                >
                  <Palette className="h-4 w-4 mr-2" />
                  Appearance
                </TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile" className="space-y-6">
                <Card className="bg-white/10 backdrop-blur-md border border-cyber-blue/20 p-6">
                  <h3 className="text-xl font-bold text-white mb-6">
                    Profile Information
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-white">First Name</Label>
                      <Input
                        value={profile.firstName}
                        onChange={(e) =>
                          setProfile({ ...profile, firstName: e.target.value })
                        }
                        className="bg-white/10 border-cyber-blue/30 text-white"
                      />
                    </div>

                    <div>
                      <Label className="text-white">Last Name</Label>
                      <Input
                        value={profile.lastName}
                        onChange={(e) =>
                          setProfile({ ...profile, lastName: e.target.value })
                        }
                        className="bg-white/10 border-cyber-blue/30 text-white"
                      />
                    </div>

                    <div>
                      <Label className="text-white">Email</Label>
                      <Input
                        value={profile.email}
                        onChange={(e) =>
                          setProfile({ ...profile, email: e.target.value })
                        }
                        className="bg-white/10 border-cyber-blue/30 text-white"
                      />
                    </div>

                    <div>
                      <Label className="text-white">Phone</Label>
                      <Input
                        value={profile.phone}
                        onChange={(e) =>
                          setProfile({ ...profile, phone: e.target.value })
                        }
                        className="bg-white/10 border-cyber-blue/30 text-white"
                      />
                    </div>

                    <div>
                      <Label className="text-white">Location</Label>
                      <Input
                        value={profile.location}
                        onChange={(e) =>
                          setProfile({ ...profile, location: e.target.value })
                        }
                        className="bg-white/10 border-cyber-blue/30 text-white"
                      />
                    </div>

                    <div>
                      <Label className="text-white">Timezone</Label>
                      <select
                        value={profile.timezone}
                        onChange={(e) =>
                          setProfile({ ...profile, timezone: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-white/10 border border-cyber-blue/30 rounded-md text-white"
                      >
                        <option value="America/Los_Angeles">
                          Pacific Time
                        </option>
                        <option value="America/New_York">Eastern Time</option>
                        <option value="Europe/London">London Time</option>
                        <option value="Asia/Tokyo">Tokyo Time</option>
                      </select>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div className="flex justify-end">
                    <Button
                      onClick={handleSaveProfile}
                      className="bg-cyber-blue hover:bg-cyber-blue-dark text-white"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save Profile
                    </Button>
                  </div>
                </Card>
              </TabsContent>

              {/* Notifications Tab */}
              <TabsContent value="notifications" className="space-y-6">
                <Card className="bg-white/10 backdrop-blur-md border border-cyber-green/20 p-6">
                  <h3 className="text-xl font-bold text-white mb-6">
                    Notification Preferences
                  </h3>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">
                          Email Notifications
                        </Label>
                        <p className="text-sm text-gray-400">
                          Receive notifications via email
                        </p>
                      </div>
                      <Switch
                        checked={notifications.email}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, email: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Push Notifications</Label>
                        <p className="text-sm text-gray-400">
                          Browser push notifications
                        </p>
                      </div>
                      <Switch
                        checked={notifications.push}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, push: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Price Alerts</Label>
                        <p className="text-sm text-gray-400">
                          Stock price movement alerts
                        </p>
                      </div>
                      <Switch
                        checked={notifications.priceAlerts}
                        onCheckedChange={(checked) =>
                          setNotifications({
                            ...notifications,
                            priceAlerts: checked,
                          })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">News Updates</Label>
                        <p className="text-sm text-gray-400">
                          Market news and analysis
                        </p>
                      </div>
                      <Switch
                        checked={notifications.newsUpdates}
                        onCheckedChange={(checked) =>
                          setNotifications({
                            ...notifications,
                            newsUpdates: checked,
                          })
                        }
                      />
                    </div>
                  </div>
                </Card>
              </TabsContent>

              {/* Privacy Tab */}
              <TabsContent value="privacy" className="space-y-6">
                <Card className="bg-white/10 backdrop-blur-md border border-cyber-purple/20 p-6">
                  <h3 className="text-xl font-bold text-white mb-6">
                    Privacy & Security
                  </h3>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Public Profile</Label>
                        <p className="text-sm text-gray-400">
                          Make your profile visible to others
                        </p>
                      </div>
                      <Switch
                        checked={privacy.profileVisible}
                        onCheckedChange={(checked) =>
                          setPrivacy({ ...privacy, profileVisible: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Share Analytics</Label>
                        <p className="text-sm text-gray-400">
                          Help improve our platform
                        </p>
                      </div>
                      <Switch
                        checked={privacy.shareAnalytics}
                        onCheckedChange={(checked) =>
                          setPrivacy({ ...privacy, shareAnalytics: checked })
                        }
                      />
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-white">
                      Data Management
                    </h4>

                    <div className="flex space-x-3">
                      <Button
                        onClick={handleExportData}
                        variant="outline"
                        className="border-cyber-blue/30 text-cyber-blue hover:bg-cyber-blue/10"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export Data
                      </Button>

                      <Button
                        onClick={handleDeleteAccount}
                        variant="outline"
                        className="border-red-500/40 text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Account
                      </Button>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              {/* Appearance Tab */}
              <TabsContent value="appearance" className="space-y-6">
                <Card className="bg-white/10 backdrop-blur-md border border-cyber-yellow/20 p-6">
                  <h3 className="text-xl font-bold text-white mb-6">
                    Appearance & Display
                  </h3>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Theme</Label>
                        <p className="text-sm text-gray-400">
                          Choose your preferred theme
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Sun className="h-4 w-4 text-yellow-400" />
                        <Switch
                          checked={theme === "dark"}
                          onCheckedChange={toggleTheme}
                        />
                        <Moon className="h-4 w-4 text-blue-400" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Sound Effects</Label>
                        <p className="text-sm text-gray-400">
                          Enable interface sounds
                        </p>
                      </div>
                      <Switch defaultChecked={false} />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-white">Animations</Label>
                        <p className="text-sm text-gray-400">
                          Reduce motion for better performance
                        </p>
                      </div>
                      <Switch defaultChecked={true} />
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
