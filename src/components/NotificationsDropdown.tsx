import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Bell,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  DollarSign,
  Activity,
  Clock,
  Check,
  X,
  Settings,
  Archive,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Notification {
  id: string;
  type: "price_alert" | "news" | "trade" | "system";
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  priority: "low" | "medium" | "high";
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface NotificationsDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
}

const NotificationsDropdown = ({
  isOpen,
  onClose,
  onToggle,
}: NotificationsDropdownProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "price_alert",
      title: "Price Alert Triggered",
      message: "NVDA reached your target price of $750.00",
      timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
      isRead: false,
      priority: "high",
      action: {
        label: "View Chart",
        onClick: () => console.log("Navigate to NVDA chart"),
      },
    },
    {
      id: "2",
      type: "trade",
      title: "Order Executed",
      message:
        "Your buy order for 100 shares of AAPL has been executed at $175.43",
      timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
      isRead: false,
      priority: "medium",
    },
    {
      id: "3",
      type: "news",
      title: "Market News",
      message:
        "Fed announces interest rate decision - Markets react positively",
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      isRead: true,
      priority: "low",
    },
    {
      id: "4",
      type: "system",
      title: "Weekly Report Ready",
      message:
        "Your portfolio performance report for this week is now available",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      isRead: true,
      priority: "low",
    },
    {
      id: "5",
      type: "price_alert",
      title: "Price Alert Triggered",
      message: "TSLA dropped below your alert price of $240.00",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
      isRead: true,
      priority: "high",
    },
  ]);

  // Add live notifications every 30 seconds
  useEffect(() => {
    const addLiveNotification = () => {
      const liveNotifications = [
        {
          id: `live_${Date.now()}`,
          type: "price_alert" as const,
          title: "Price Alert Triggered",
          message: `MSFT reached your target price of $${(Math.random() * 50 + 300).toFixed(2)}`,
          timestamp: new Date(),
          isRead: false,
          priority: "high" as const,
        },
        {
          id: `live_${Date.now()}`,
          type: "trade" as const,
          title: "Order Executed",
          message: `Your ${Math.random() > 0.5 ? "buy" : "sell"} order has been executed`,
          timestamp: new Date(),
          isRead: false,
          priority: "medium" as const,
        },
        {
          id: `live_${Date.now()}`,
          type: "news" as const,
          title: "Market Update",
          message: "Major market movement detected in tech sector",
          timestamp: new Date(),
          isRead: false,
          priority: "low" as const,
        },
      ];

      const randomNotification =
        liveNotifications[Math.floor(Math.random() * liveNotifications.length)];

      setNotifications((prev) => [randomNotification, ...prev.slice(0, 9)]); // Keep only 10 notifications

      // Play notification sound (if user has audio enabled)
      try {
        const audio = new Audio(
          "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmgfBSuJ1e/AciYFEHfJ8N2ZRwoTUqrg77BdGQg+ltryxnkpBDiM0fPTgjMGLXfH8N+SMQEQX7Xo6bJbGAc8ldby0H4wBSyEzfTTgysIFnPK7+OZSA0PWKzl7apbGAk7ltrs0IUxBSuB0fLPfCoGGX7M7+WXSgwSVKvh7KlaGgU9ltDuyIUwBiaB0fLPfzQHEHPK6d2YSg0QVKzh7atZGAo7mNLrz4ksZiEHNG7L7+OWRw0PVqzl7ahZGAo9ltDw0YsyBS2C0fLNfzQHGHvM7uSYTAwRUqzh7KhYGAk6mtLrz4kyBCeB0fHNfzYIDfJ8gzEV",
        );
        audio.volume = 0.3;
        audio.play().catch(() => {}); // Ignore errors if audio fails
      } catch (error) {
        // Ignore audio errors
      }
    };

    const interval = setInterval(addLiveNotification, 30000); // Add notification every 30 seconds

    return () => clearInterval(interval);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const getNotificationIcon = (type: string, priority: string) => {
    const iconClass = cn(
      "h-4 w-4",
      priority === "high"
        ? "text-red-400"
        : priority === "medium"
          ? "text-yellow-400"
          : "text-blue-400",
    );

    switch (type) {
      case "price_alert":
        return <TrendingUp className={iconClass} />;
      case "trade":
        return <DollarSign className={iconClass} />;
      case "news":
        return <Activity className={iconClass} />;
      case "system":
        return <Settings className={iconClass} />;
      default:
        return <Bell className={iconClass} />;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification,
      ),
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, isRead: true })),
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) =>
      prev.filter((notification) => notification.id !== id),
    );
  };

  const formatTimeAgo = (date: Date) => {
    const diff = Date.now() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return `${minutes}m ago`;
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Icon Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={onToggle}
        className="text-white/80 hover:text-white hover:bg-white/10 px-2 py-1 relative"
      >
        <Bell className={cn("h-4 w-4", unreadCount > 0 && "animate-pulse")} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-cyber-red rounded-full flex items-center justify-center animate-pulse">
            <span className="text-xs text-white font-bold">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          </span>
        )}
      </Button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-0 mt-2 w-96 bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-xl shadow-2xl z-50 max-h-96 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
              <h3 className="text-lg font-semibold text-white">
                Notifications
              </h3>
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <Button
                    onClick={markAllAsRead}
                    variant="ghost"
                    size="sm"
                    className="text-blue-400 hover:text-blue-300 text-xs"
                  >
                    Mark all read
                  </Button>
                )}
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/40">
                  {notifications.length}
                </Badge>
              </div>
            </div>

            {/* Notifications List */}
            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-6 text-center">
                  <Bell className="h-12 w-12 mx-auto mb-3 text-gray-500" />
                  <p className="text-gray-400">No notifications yet</p>
                </div>
              ) : (
                <div className="space-y-1 p-2">
                  {notifications.map((notification, index) => (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, x: -20, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      whileHover={{ scale: 1.01 }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.05,
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                      className={cn(
                        "p-3 rounded-lg border transition-all duration-200 cursor-pointer group relative",
                        notification.isRead
                          ? "bg-gray-800/30 border-gray-700/30"
                          : "bg-blue-500/5 border-blue-500/20 hover:bg-blue-500/10",
                      )}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          {getNotificationIcon(
                            notification.type,
                            notification.priority,
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4
                              className={cn(
                                "text-sm font-medium truncate",
                                notification.isRead
                                  ? "text-gray-300"
                                  : "text-white",
                              )}
                            >
                              {notification.title}
                            </h4>
                            <div className="flex items-center space-x-1">
                              {!notification.isRead && (
                                <div className="w-2 h-2 bg-blue-400 rounded-full" />
                              )}
                              <Button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteNotification(notification.id);
                                }}
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-red-400"
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>

                          <p
                            className={cn(
                              "text-sm mb-2",
                              notification.isRead
                                ? "text-gray-500"
                                : "text-gray-300",
                            )}
                          >
                            {notification.message}
                          </p>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-1 text-xs text-gray-500">
                              <Clock className="h-3 w-3" />
                              <span>
                                {formatTimeAgo(notification.timestamp)}
                              </span>
                            </div>

                            {notification.action && (
                              <Button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  notification.action!.onClick();
                                }}
                                size="sm"
                                variant="ghost"
                                className="text-blue-400 hover:text-blue-300 text-xs h-6 px-2"
                              >
                                {notification.action.label}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <>
                <Separator className="bg-gray-700/50" />
                <div className="p-3">
                  <Button
                    variant="ghost"
                    className="w-full text-blue-400 hover:text-blue-300 hover:bg-blue-500/10"
                    onClick={() => console.log("View all notifications")}
                  >
                    View All Notifications
                  </Button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationsDropdown;
