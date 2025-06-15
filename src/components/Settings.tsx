import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  User,
  Bell,
  Shield,
  Monitor,
  Save,
  X,
  RefreshCw,
  Download,
  Trash2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  MapPin,
  Globe,
  Clock,
  Palette,
  Moon,
  Sun,
  Volume2,
  Vibrate,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

interface SettingsProps {
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
}

const Settings = ({ isOpen = false, onClose, className }: SettingsProps) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");
  const [isSaving, setIsSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Profile settings - exactly like your image
  const [profileSettings, setProfileSettings] = useState({
    firstName: "Anant",
    lastName: "User",
    email: "demo@pharmassist.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    timezone: "Pacific Time",
  });

  // Notification settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    priceAlerts: true,
    newsUpdates: false,
    marketOpen: true,
    orderConfirmations: true,
    weeklyReports: false,
    socialUpdates: false,
  });

  // Privacy settings - matching your image
  const [privacySettings, setPrivacySettings] = useState({
    publicProfile: true,
    shareAnalytics: false,
    cookieConsent: true,
    dataSharing: false,
    thirdPartyAccess: false,
  });

  // Appearance settings
  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: "dark",
    language: "English",
    currency: "USD",
    dateFormat: "MM/DD/YYYY",
    soundEffects: true,
    animations: true,
    compactMode: false,
  });

  // Password change
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "privacy", label: "Privacy", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Monitor },
  ];

  const timezones = [
    "Pacific Time",
    "Mountain Time",
    "Central Time",
    "Eastern Time",
    "GMT",
    "CET",
    "JST",
    "IST",
  ];

  const handleSaveProfile = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSaving(false);
    console.log("Profile saved:", profileSettings);
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSaving(false);

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    alert("Password changed successfully!");
  };

  const handleExportData = () => {
    alert("Data export initiated. You'll receive an email with your data.");
  };

  const handleDeleteAccount = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete your account? This action cannot be undone.",
    );
    if (confirmed) {
      alert("Account deletion initiated. You'll receive a confirmation email.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className={cn(
          "bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden shadow-2xl",
          className,
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
          <h2 className="text-2xl font-bold text-white">Settings</h2>
          <Button
            onClick={onClose}
            variant="ghost"
            size="icon"
            className="text-gray-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex h-full max-h-[calc(90vh-100px)]">
          {/* Tab Navigation */}
          <div className="w-64 border-r border-gray-700/50 p-4">
            <div className="space-y-1">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    "w-full flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 text-left",
                    activeTab === tab.id
                      ? "bg-blue-500 text-white shadow-lg"
                      : "text-gray-400 hover:text-white hover:bg-gray-800/50",
                  )}
                >
                  <tab.icon className="h-4 w-4" />
                  <span className="font-medium">{tab.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              {/* Profile Tab */}
              {activeTab === "profile" && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      Profile Information
                    </h3>
                    <p className="text-gray-400">
                      Update your personal details and preferences
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <Label className="text-gray-300 text-sm">
                          First Name
                        </Label>
                        <Input
                          value={profileSettings.firstName}
                          onChange={(e) =>
                            setProfileSettings((prev) => ({
                              ...prev,
                              firstName: e.target.value,
                            }))
                          }
                          className="bg-gray-800/50 border-gray-700 text-white mt-1"
                          placeholder="Enter first name"
                        />
                      </div>

                      <div>
                        <Label className="text-gray-300 text-sm">Email</Label>
                        <Input
                          type="email"
                          value={profileSettings.email}
                          onChange={(e) =>
                            setProfileSettings((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          className="bg-gray-800/50 border-gray-700 text-white mt-1"
                          placeholder="Enter email address"
                        />
                      </div>

                      <div>
                        <Label className="text-gray-300 text-sm">
                          Location
                        </Label>
                        <Input
                          value={profileSettings.location}
                          onChange={(e) =>
                            setProfileSettings((prev) => ({
                              ...prev,
                              location: e.target.value,
                            }))
                          }
                          className="bg-gray-800/50 border-gray-700 text-white mt-1"
                          placeholder="Enter location"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label className="text-gray-300 text-sm">
                          Last Name
                        </Label>
                        <Input
                          value={profileSettings.lastName}
                          onChange={(e) =>
                            setProfileSettings((prev) => ({
                              ...prev,
                              lastName: e.target.value,
                            }))
                          }
                          className="bg-gray-800/50 border-gray-700 text-white mt-1"
                          placeholder="Enter last name"
                        />
                      </div>

                      <div>
                        <Label className="text-gray-300 text-sm">Phone</Label>
                        <Input
                          value={profileSettings.phone}
                          onChange={(e) =>
                            setProfileSettings((prev) => ({
                              ...prev,
                              phone: e.target.value,
                            }))
                          }
                          className="bg-gray-800/50 border-gray-700 text-white mt-1"
                          placeholder="Enter phone number"
                        />
                      </div>

                      <div>
                        <Label className="text-gray-300 text-sm">
                          Timezone
                        </Label>
                        <Select
                          value={profileSettings.timezone}
                          onValueChange={(value) =>
                            setProfileSettings((prev) => ({
                              ...prev,
                              timezone: value,
                            }))
                          }
                        >
                          <SelectTrigger className="bg-gray-800/50 border-gray-700 text-white mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-800 border-gray-700">
                            {timezones.map((tz) => (
                              <SelectItem
                                key={tz}
                                value={tz}
                                className="text-white hover:bg-gray-700"
                              >
                                {tz}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button
                      onClick={handleSaveProfile}
                      disabled={isSaving}
                      className="bg-blue-500 hover:bg-blue-600 text-white"
                    >
                      {isSaving ? (
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Save className="h-4 w-4 mr-2" />
                      )}
                      {isSaving ? "Saving..." : "Save Profile"}
                    </Button>
                  </div>

                  {/* Change Password Section */}
                  <Separator className="bg-gray-700/50" />

                  <div>
                    <h4 className="text-lg font-semibold text-white mb-4">
                      Change Password
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-gray-300 text-sm">
                          Current Password
                        </Label>
                        <div className="relative">
                          <Input
                            type={showPassword ? "text" : "password"}
                            value={passwordData.currentPassword}
                            onChange={(e) =>
                              setPasswordData((prev) => ({
                                ...prev,
                                currentPassword: e.target.value,
                              }))
                            }
                            className="bg-gray-800/50 border-gray-700 text-white mt-1 pr-10"
                            placeholder="Current password"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-1 h-8 w-8 text-gray-400 hover:text-white"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>

                      <div>
                        <Label className="text-gray-300 text-sm">
                          New Password
                        </Label>
                        <div className="relative">
                          <Input
                            type={showNewPassword ? "text" : "password"}
                            value={passwordData.newPassword}
                            onChange={(e) =>
                              setPasswordData((prev) => ({
                                ...prev,
                                newPassword: e.target.value,
                              }))
                            }
                            className="bg-gray-800/50 border-gray-700 text-white mt-1 pr-10"
                            placeholder="New password"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-1 h-8 w-8 text-gray-400 hover:text-white"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                          >
                            {showNewPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>

                      <div>
                        <Label className="text-gray-300 text-sm">
                          Confirm Password
                        </Label>
                        <div className="relative">
                          <Input
                            type={showConfirmPassword ? "text" : "password"}
                            value={passwordData.confirmPassword}
                            onChange={(e) =>
                              setPasswordData((prev) => ({
                                ...prev,
                                confirmPassword: e.target.value,
                              }))
                            }
                            className="bg-gray-800/50 border-gray-700 text-white mt-1 pr-10"
                            placeholder="Confirm password"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-1 h-8 w-8 text-gray-400 hover:text-white"
                            onClick={() =>
                              setShowConfirmPassword(!showConfirmPassword)
                            }
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={handleChangePassword}
                      disabled={
                        isSaving ||
                        !passwordData.currentPassword ||
                        !passwordData.newPassword
                      }
                      className="mt-4 bg-blue-500 hover:bg-blue-600 text-white"
                    >
                      <Lock className="h-4 w-4 mr-2" />
                      Change Password
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Notifications Tab */}
              {activeTab === "notifications" && (
                <motion.div
                  key="notifications"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      Notifications
                    </h3>
                    <p className="text-gray-400">
                      Configure your notification preferences
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-white">
                        Communication
                      </h4>

                      <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                        <div>
                          <Label className="text-gray-300">
                            Email Notifications
                          </Label>
                          <p className="text-sm text-gray-500">
                            Receive notifications via email
                          </p>
                        </div>
                        <Switch
                          checked={notificationSettings.emailNotifications}
                          onCheckedChange={(checked) =>
                            setNotificationSettings((prev) => ({
                              ...prev,
                              emailNotifications: checked,
                            }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                        <div>
                          <Label className="text-gray-300">
                            Push Notifications
                          </Label>
                          <p className="text-sm text-gray-500">
                            Receive push notifications
                          </p>
                        </div>
                        <Switch
                          checked={notificationSettings.pushNotifications}
                          onCheckedChange={(checked) =>
                            setNotificationSettings((prev) => ({
                              ...prev,
                              pushNotifications: checked,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-white">
                        Trading Alerts
                      </h4>

                      <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                        <div>
                          <Label className="text-gray-300">Price Alerts</Label>
                          <p className="text-sm text-gray-500">
                            Get notified when prices reach your targets
                          </p>
                        </div>
                        <Switch
                          checked={notificationSettings.priceAlerts}
                          onCheckedChange={(checked) =>
                            setNotificationSettings((prev) => ({
                              ...prev,
                              priceAlerts: checked,
                            }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                        <div>
                          <Label className="text-gray-300">Market Open</Label>
                          <p className="text-sm text-gray-500">
                            Notify when markets open
                          </p>
                        </div>
                        <Switch
                          checked={notificationSettings.marketOpen}
                          onCheckedChange={(checked) =>
                            setNotificationSettings((prev) => ({
                              ...prev,
                              marketOpen: checked,
                            }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                        <div>
                          <Label className="text-gray-300">
                            Order Confirmations
                          </Label>
                          <p className="text-sm text-gray-500">
                            Confirm trade executions
                          </p>
                        </div>
                        <Switch
                          checked={notificationSettings.orderConfirmations}
                          onCheckedChange={(checked) =>
                            setNotificationSettings((prev) => ({
                              ...prev,
                              orderConfirmations: checked,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-white">
                        Content Updates
                      </h4>

                      <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                        <div>
                          <Label className="text-gray-300">News Updates</Label>
                          <p className="text-sm text-gray-500">
                            Market news and analysis
                          </p>
                        </div>
                        <Switch
                          checked={notificationSettings.newsUpdates}
                          onCheckedChange={(checked) =>
                            setNotificationSettings((prev) => ({
                              ...prev,
                              newsUpdates: checked,
                            }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                        <div>
                          <Label className="text-gray-300">
                            Weekly Reports
                          </Label>
                          <p className="text-sm text-gray-500">
                            Portfolio performance summaries
                          </p>
                        </div>
                        <Switch
                          checked={notificationSettings.weeklyReports}
                          onCheckedChange={(checked) =>
                            setNotificationSettings((prev) => ({
                              ...prev,
                              weeklyReports: checked,
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Privacy Tab */}
              {activeTab === "privacy" && (
                <motion.div
                  key="privacy"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      Privacy & Security
                    </h3>
                    <p className="text-gray-400">
                      Manage your privacy and data settings
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                        <div>
                          <Label className="text-gray-300">
                            Public Profile
                          </Label>
                          <p className="text-sm text-gray-500">
                            Make your profile visible to others
                          </p>
                        </div>
                        <Switch
                          checked={privacySettings.publicProfile}
                          onCheckedChange={(checked) =>
                            setPrivacySettings((prev) => ({
                              ...prev,
                              publicProfile: checked,
                            }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                        <div>
                          <Label className="text-gray-300">
                            Share Analytics
                          </Label>
                          <p className="text-sm text-gray-500">
                            Help improve our platform
                          </p>
                        </div>
                        <Switch
                          checked={privacySettings.shareAnalytics}
                          onCheckedChange={(checked) =>
                            setPrivacySettings((prev) => ({
                              ...prev,
                              shareAnalytics: checked,
                            }))
                          }
                        />
                      </div>
                    </div>

                    <Separator className="bg-gray-700/50" />

                    <div>
                      <h4 className="text-lg font-semibold text-white mb-4">
                        Data Management
                      </h4>
                      <div className="flex space-x-4">
                        <Button
                          onClick={handleExportData}
                          variant="outline"
                          className="border-blue-600/50 text-blue-400 hover:bg-blue-500/20 hover:border-blue-500"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Export Data
                        </Button>

                        <Button
                          onClick={handleDeleteAccount}
                          variant="outline"
                          className="border-red-600/50 text-red-400 hover:bg-red-500/20 hover:border-red-500"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete Account
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Appearance Tab */}
              {activeTab === "appearance" && (
                <motion.div
                  key="appearance"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 space-y-6"
                >
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      Appearance
                    </h3>
                    <p className="text-gray-400">
                      Customize the look and feel of your dashboard
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-white">
                        Theme
                      </h4>

                      <div className="grid grid-cols-2 gap-4">
                        <div
                          onClick={() =>
                            setAppearanceSettings((prev) => ({
                              ...prev,
                              theme: "dark",
                            }))
                          }
                          className={cn(
                            "p-4 rounded-lg border-2 cursor-pointer transition-all",
                            appearanceSettings.theme === "dark"
                              ? "border-blue-500 bg-blue-500/20"
                              : "border-gray-700 bg-gray-800/30 hover:border-gray-600",
                          )}
                        >
                          <div className="flex items-center space-x-2">
                            <Moon className="h-5 w-5 text-white" />
                            <span className="text-white font-medium">Dark</span>
                          </div>
                        </div>

                        <div
                          onClick={() =>
                            setAppearanceSettings((prev) => ({
                              ...prev,
                              theme: "light",
                            }))
                          }
                          className={cn(
                            "p-4 rounded-lg border-2 cursor-pointer transition-all",
                            appearanceSettings.theme === "light"
                              ? "border-blue-500 bg-blue-500/20"
                              : "border-gray-700 bg-gray-800/30 hover:border-gray-600",
                          )}
                        >
                          <div className="flex items-center space-x-2">
                            <Sun className="h-5 w-5 text-white" />
                            <span className="text-white font-medium">
                              Light
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-white">
                        Interface
                      </h4>

                      <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                        <div>
                          <Label className="text-gray-300">Sound Effects</Label>
                          <p className="text-sm text-gray-500">
                            Play sounds for notifications
                          </p>
                        </div>
                        <Switch
                          checked={appearanceSettings.soundEffects}
                          onCheckedChange={(checked) =>
                            setAppearanceSettings((prev) => ({
                              ...prev,
                              soundEffects: checked,
                            }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                        <div>
                          <Label className="text-gray-300">Animations</Label>
                          <p className="text-sm text-gray-500">
                            Enable smooth animations
                          </p>
                        </div>
                        <Switch
                          checked={appearanceSettings.animations}
                          onCheckedChange={(checked) =>
                            setAppearanceSettings((prev) => ({
                              ...prev,
                              animations: checked,
                            }))
                          }
                        />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                        <div>
                          <Label className="text-gray-300">Compact Mode</Label>
                          <p className="text-sm text-gray-500">
                            Reduce spacing for smaller screens
                          </p>
                        </div>
                        <Switch
                          checked={appearanceSettings.compactMode}
                          onCheckedChange={(checked) =>
                            setAppearanceSettings((prev) => ({
                              ...prev,
                              compactMode: checked,
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Settings;
