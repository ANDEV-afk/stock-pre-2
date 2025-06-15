import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import NotificationsDropdown from "@/components/NotificationsDropdown";
import {
  TrendingUp,
  BarChart3,
  User,
  Menu,
  X,
  Home,
  LogIn,
  UserPlus,
  LogOut,
  Activity,
  Star,
  DollarSign,
  Code,
  MessageCircle,
  Newspaper,
  ChevronDown,
  Zap,
  Shield,
  Settings as SettingsIcon,
  RefreshCw,
  Bell,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { scrollY } = useScroll();

  // Advanced scroll animations
  const navbarOpacity = useTransform(scrollY, [0, 100], [0.95, 0.98]);
  const navbarBlur = useTransform(scrollY, [0, 100], [12, 20]);
  const logoScale = useTransform(scrollY, [0, 100], [1, 0.95]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Home", icon: Home, color: "cyber-blue" },
    {
      href: "/global-markets",
      label: "Markets",
      icon: Activity,
      color: "cyber-green",
    },
    { href: "/news", label: "News", icon: Newspaper, color: "cyber-purple" },
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: BarChart3,
      authRequired: true,
      color: "cyber-yellow",
    },
    {
      href: "/predict",
      label: "Predict",
      icon: TrendingUp,
      authRequired: true,
      color: "cyber-red",
    },
  ];

  const productItems = [
    {
      href: "/features",
      label: "Features",
      icon: Star,
      description: "Comprehensive feature overview",
      color: "cyber-blue",
    },
    {
      href: "/pricing",
      label: "Pricing",
      icon: DollarSign,
      description: "Simple, transparent pricing",
      color: "cyber-green",
    },
  ];

  const companyItems = [
    {
      href: "/about",
      label: "About",
      icon: Shield,
      description: "Learn about our mission and team",
      color: "cyber-purple",
    },
    {
      href: "/careers",
      label: "Careers",
      icon: User,
      description: "Join our growing team",
      color: "cyber-yellow",
    },
    {
      href: "/privacy",
      label: "Privacy",
      icon: Shield,
      description: "Privacy policy and data protection",
      color: "cyber-blue",
    },
    {
      href: "/terms",
      label: "Terms",
      icon: BarChart3,
      description: "Terms of service and conditions",
      color: "cyber-green",
    },
  ];

  const resourceItems = [
    {
      href: "/support",
      label: "Support",
      icon: MessageCircle,
      description: "Get help and answers",
      color: "cyber-purple",
    },
    {
      href: "/features",
      label: "Documentation",
      icon: Code,
      description: "Learn how to use StockVision",
      color: "cyber-blue",
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navItemVariants = {
    initial: { opacity: 0, y: -20, scale: 0.9 },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 30,
      },
    },
    hover: {
      scale: 1.05,
      y: -2,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
      },
    },
    tap: { scale: 0.95 },
  };

  const glowVariants = {
    initial: { opacity: 0, scale: 0.8 },
    hover: {
      opacity: 1,
      scale: 1.2,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
          duration: 0.8,
        }}
        style={{
          backdropFilter: `blur(${navbarBlur}px)`,
          backgroundColor: `rgba(17, 24, 39, ${navbarOpacity})`,
        }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 shadow-2xl"
      >
        {/* Animated border gradient */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-cyber-blue/20 via-cyber-purple/20 to-cyber-green/20"
          animate={{
            background: [
              "linear-gradient(90deg, rgba(0,122,255,0.2) 0%, rgba(88,86,214,0.2) 50%, rgba(52,199,89,0.2) 100%)",
              "linear-gradient(90deg, rgba(52,199,89,0.2) 0%, rgba(0,122,255,0.2) 50%, rgba(88,86,214,0.2) 100%)",
              "linear-gradient(90deg, rgba(88,86,214,0.2) 0%, rgba(52,199,89,0.2) 50%, rgba(0,122,255,0.2) 100%)",
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ height: "1px", bottom: 0 }}
        />

        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Enhanced Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <motion.div
                style={{ scale: logoScale }}
                whileHover={{
                  scale: 1.1,
                  rotate: 5,
                }}
                whileTap={{ scale: 0.95 }}
                className="relative p-2 bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20 rounded-xl backdrop-blur-sm border border-white/10"
              >
                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-cyber-blue to-cyber-purple rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(0,122,255,0)",
                      "0 0 40px rgba(0,122,255,0.3)",
                      "0 0 20px rgba(0,122,255,0)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <TrendingUp className="h-6 w-6 text-cyber-blue relative z-10" />
                <motion.div
                  className="absolute top-0 right-0 w-2 h-2 bg-cyber-green rounded-full"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.8, 1, 0.8],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <motion.span
                className="text-xl font-bold bg-gradient-to-r from-white via-cyber-blue to-white bg-clip-text text-transparent"
                whileHover={{
                  background:
                    "linear-gradient(45deg, #007AFF, #5856D6, #34C759, #007AFF)",
                  transition: { duration: 0.5 },
                }}
              >
                Stock<span className="text-cyber-blue">Vision</span>
              </motion.span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden 2xl:flex items-center space-x-1">
              {navItems.map((item, index) => {
                if (item.authRequired && !isAuthenticated) return null;

                const Icon = item.icon;
                const isActive = location.pathname === item.href;

                return (
                  <motion.div
                    key={item.href}
                    variants={navItemVariants}
                    initial="initial"
                    animate="animate"
                    whileHover="hover"
                    whileTap="tap"
                    transition={{ delay: index * 0.1 }}
                    onMouseEnter={() => setHoveredItem(item.href)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <Link to={item.href} className="relative group">
                      <motion.div
                        className={cn(
                          "relative px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center space-x-2 overflow-hidden",
                          isActive
                            ? "bg-gradient-to-r from-cyber-blue/20 to-cyber-purple/20 text-white border border-cyber-blue/30"
                            : "text-white/80 hover:text-white hover:bg-white/5",
                        )}
                      >
                        {/* Animated background */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileHover={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3 }}
                        />

                        {/* Glow effect */}
                        {hoveredItem === item.href && (
                          <motion.div
                            variants={glowVariants}
                            initial="initial"
                            animate="hover"
                            className="absolute inset-0 bg-gradient-to-r from-cyber-blue/20 to-cyber-purple/20 rounded-xl"
                          />
                        )}

                        <Icon className="h-4 w-4 relative z-10" />
                        <span className="relative z-10">{item.label}</span>

                        {/* Active indicator */}
                        {isActive && (
                          <motion.div
                            className="absolute bottom-0 left-1/2 w-1/2 h-0.5 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-full"
                            layoutId="activeIndicator"
                            transition={{
                              type: "spring",
                              stiffness: 500,
                              damping: 30,
                            }}
                          />
                        )}
                      </motion.div>
                    </Link>
                  </motion.div>
                );
              })}

              {/* Enhanced Dropdown Menus */}
              {[
                {
                  items: productItems,
                  label: "Products",
                  icon: Star,
                  state: isProductsOpen,
                  setter: setIsProductsOpen,
                },
                {
                  items: companyItems,
                  label: "Company",
                  icon: Zap,
                  state: isCompanyOpen,
                  setter: setIsCompanyOpen,
                },
                {
                  items: resourceItems,
                  label: "Resources",
                  icon: MessageCircle,
                  state: isResourcesOpen,
                  setter: setIsResourcesOpen,
                },
              ].map((dropdown) => (
                <div key={dropdown.label} className="relative">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                    onMouseEnter={() => dropdown.setter(true)}
                    onMouseLeave={() => dropdown.setter(false)}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center space-x-2 text-white/80 hover:text-white hover:bg-white/5 relative group"
                  >
                    <motion.div className="absolute inset-0 bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <dropdown.icon className="h-4 w-4 relative z-10" />
                    <span className="relative z-10">{dropdown.label}</span>
                    <motion.div
                      animate={{ rotate: dropdown.state ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="h-3 w-3 relative z-10" />
                    </motion.div>
                  </motion.button>

                  <AnimatePresence>
                    {dropdown.state && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                        onMouseEnter={() => dropdown.setter(true)}
                        onMouseLeave={() => dropdown.setter(false)}
                        className="absolute top-full left-0 mt-2 w-80 bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden"
                      >
                        {/* Animated background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-cyber-blue/5 to-cyber-purple/5" />

                        <div className="relative p-3">
                          {dropdown.items.map((item, index) => {
                            const Icon = item.icon;
                            return (
                              <motion.div
                                key={item.href}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                              >
                                <Link to={item.href}>
                                  <motion.div
                                    whileHover={{ scale: 1.02, x: 4 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white/5 transition-all duration-300 group relative overflow-hidden"
                                  >
                                    {/* Hover glow */}
                                    <motion.div className="absolute inset-0 bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    <div className="relative z-10 p-2 bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20 rounded-lg">
                                      <Icon className="h-5 w-5 text-cyber-blue" />
                                    </div>
                                    <div className="relative z-10">
                                      <div className="text-white font-medium group-hover:text-cyber-blue transition-colors duration-300">
                                        {item.label}
                                      </div>
                                      <div className="text-white/60 text-sm mt-1">
                                        {item.description}
                                      </div>
                                    </div>
                                  </motion.div>
                                </Link>
                              </motion.div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Compact Navigation for medium screens */}
            <div className="hidden md:flex 2xl:hidden items-center space-x-1">
              {navItems.slice(0, 3).map((item, index) => {
                if (item.authRequired && !isAuthenticated) return null;

                const Icon = item.icon;
                const isActive = location.pathname === item.href;

                return (
                  <motion.div
                    key={item.href}
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link to={item.href}>
                      <div
                        className={cn(
                          "px-3 py-2 rounded-xl text-xs font-medium transition-all duration-300 flex items-center space-x-1.5 relative group",
                          isActive
                            ? "bg-cyber-blue text-white"
                            : "text-white/80 hover:text-white hover:bg-white/10",
                        )}
                      >
                        <Icon className="h-3 w-3" />
                        <span className="hidden lg:inline">{item.label}</span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Enhanced Auth Section */}
            <div className="hidden 2xl:flex items-center space-x-1">
              {isAuthenticated ? (
                <div className="flex items-center space-x-1">
                  {/* Enhanced User Profile Link */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      to="/profile"
                      className="flex items-center space-x-1.5 hover:bg-white/5 rounded-xl p-1.5 transition-all duration-300 mr-1 group relative"
                    >
                      {/* Glow effect */}
                      <motion.div className="absolute inset-0 bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {user?.avatar ? (
                        <div className="relative">
                          <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0 border border-cyber-blue/30 relative z-10">
                            <img
                              src={user.avatar}
                              alt={`${user.firstName} ${user.lastName}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {/* Online indicator */}
                          <motion.div
                            className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-cyber-green rounded-full border border-gray-900"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.8, 1, 0.8],
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        </div>
                      ) : (
                        <div className="relative">
                          <div className="w-7 h-7 bg-gradient-to-br from-cyber-blue to-cyber-purple rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
                            <span className="text-white text-xs font-semibold">
                              {user?.firstName?.charAt(0) || "D"}
                              {user?.lastName?.charAt(0) || "U"}
                            </span>
                          </div>
                          <motion.div
                            className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-cyber-green rounded-full border border-gray-900"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.8, 1, 0.8],
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        </div>
                      )}
                      <div className="text-right hidden 3xl:block relative z-10">
                        <div className="text-xs text-white font-medium whitespace-nowrap">
                          {user?.firstName || "Demo"}
                        </div>
                        <div className="text-xs text-cyber-blue whitespace-nowrap flex items-center">
                          <Sparkles className="h-2 w-2 mr-1" />
                          Free
                        </div>
                      </div>
                    </Link>
                  </motion.div>

                  {/* Enhanced Notifications */}
                  <NotificationsDropdown
                    isOpen={isNotificationsOpen}
                    onClose={() => setIsNotificationsOpen(false)}
                    onToggle={() =>
                      setIsNotificationsOpen(!isNotificationsOpen)
                    }
                  />

                  {/* Enhanced Settings */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Link to="/settings">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-xl relative group"
                      >
                        <motion.div className="absolute inset-0 bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <SettingsIcon className="h-4 w-4 relative z-10" />
                      </Button>
                    </Link>
                  </motion.div>

                  {/* Enhanced Refresh Data */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      size="sm"
                      onClick={() => window.location.reload()}
                      className="bg-gradient-to-r from-cyber-blue to-cyber-purple hover:from-cyber-blue-dark hover:to-cyber-purple-dark text-white px-2 py-1 text-xs rounded-xl shadow-lg hover:shadow-cyber transition-all duration-300 relative group overflow-hidden"
                    >
                      <motion.div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="relative z-10"
                      >
                        <RefreshCw className="h-3 w-3 mr-1" />
                      </motion.div>
                      <span className="relative z-10">Refresh</span>
                    </Button>
                  </motion.div>

                  {/* Enhanced Logout */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      onClick={handleLogout}
                      variant="ghost"
                      size="sm"
                      className="text-white/70 hover:text-cyber-red hover:bg-cyber-red/10 p-1.5 rounded-xl transition-all duration-300 relative group"
                    >
                      <motion.div className="absolute inset-0 bg-cyber-red/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <LogOut className="h-4 w-4 relative z-10" />
                    </Button>
                  </motion.div>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link to="/login">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white/80 hover:text-cyber-blue hover:bg-cyber-blue/10 px-4 py-2 rounded-xl transition-all duration-300 relative group"
                      >
                        <motion.div className="absolute inset-0 bg-cyber-blue/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <LogIn className="h-4 w-4 mr-2 relative z-10" />
                        <span className="relative z-10">Sign In</span>
                      </Button>
                    </Link>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link to="/register">
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-cyber-blue to-cyber-purple hover:from-cyber-blue-dark hover:to-cyber-purple-dark text-white shadow-cyber px-4 py-2 rounded-xl transition-all duration-300 relative group overflow-hidden"
                      >
                        <motion.div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <UserPlus className="h-4 w-4 mr-2 relative z-10" />
                        <span className="relative z-10">Get Started</span>
                      </Button>
                    </Link>
                  </motion.div>
                </div>
              )}
            </div>

            {/* Enhanced Compact Auth Section */}
            <div className="hidden md:flex 2xl:hidden items-center space-x-1">
              {isAuthenticated ? (
                <div className="flex items-center space-x-1">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      to="/profile"
                      className="flex items-center space-x-1 hover:bg-white/10 rounded-lg p-1.5 transition-colors mr-2"
                    >
                      {user?.avatar ? (
                        <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 border border-cyber-blue/30">
                          <img
                            src={user.avatar}
                            alt={`${user.firstName} ${user.lastName}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-6 h-6 bg-gradient-to-br from-cyber-blue to-cyber-purple rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs font-semibold">
                            {user?.firstName?.charAt(0) || "D"}
                            {user?.lastName?.charAt(0) || "U"}
                          </span>
                        </div>
                      )}
                    </Link>
                  </motion.div>

                  <NotificationsDropdown
                    isOpen={isNotificationsOpen}
                    onClose={() => setIsNotificationsOpen(false)}
                    onToggle={() =>
                      setIsNotificationsOpen(!isNotificationsOpen)
                    }
                  />

                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Link to="/settings">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white/80 hover:text-white hover:bg-white/10 p-1.5"
                      >
                        <SettingsIcon className="h-3 w-3" />
                      </Button>
                    </Link>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      onClick={handleLogout}
                      variant="ghost"
                      size="sm"
                      className="text-white/70 hover:text-cyber-red hover:bg-cyber-red/10 p-1.5"
                    >
                      <LogOut className="h-3 w-3" />
                    </Button>
                  </motion.div>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link to="/login">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white/80 hover:text-cyber-blue hover:bg-cyber-blue/10 px-2 py-1 text-xs"
                    >
                      <LogIn className="h-3 w-3 mr-1" />
                      <span className="hidden xl:inline">Sign In</span>
                    </Button>
                  </Link>

                  <Link to="/register">
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-cyber-blue to-cyber-purple hover:from-cyber-blue-dark hover:to-cyber-purple-dark text-white shadow-cyber px-2 py-1 text-xs"
                    >
                      <UserPlus className="h-3 w-3 mr-1" />
                      <span className="hidden xl:inline">Get Started</span>
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Enhanced Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleMobileMenu}
              className="md:hidden p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 relative group"
            >
              <motion.div className="absolute inset-0 bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <motion.div
                animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5 text-white" />
                ) : (
                  <Menu className="h-5 w-5 text-white" />
                )}
              </motion.div>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Enhanced Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 30,
            }}
            className="md:hidden fixed top-16 left-0 right-0 z-40 bg-gray-900/98 backdrop-blur-xl border-b border-white/10"
          >
            <div className="max-w-7xl mx-auto px-4 py-6 space-y-3">
              {navItems.map((item, index) => {
                if (item.authRequired && !isAuthenticated) return null;

                const Icon = item.icon;
                const isActive = location.pathname === item.href;

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link to={item.href} onClick={closeMobileMenu}>
                      <motion.div
                        whileHover={{ scale: 1.02, x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                          "flex items-center space-x-3 p-4 rounded-xl transition-all duration-300 relative group",
                          isActive
                            ? "bg-cyber-blue text-white"
                            : "text-white/80 hover:text-cyber-blue hover:bg-white/5",
                        )}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="font-medium">{item.label}</span>
                      </motion.div>
                    </Link>
                  </motion.div>
                );
              })}

              {/* Mobile Auth Section */}
              <div className="border-t border-white/10 pt-4">
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 px-3">
                      {user?.avatar ? (
                        <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2 border-cyber-blue/30">
                          <img
                            src={user.avatar}
                            alt={`${user.firstName} ${user.lastName}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-10 h-10 bg-gradient-to-br from-cyber-blue to-cyber-purple rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-semibold">
                            {user?.firstName?.charAt(0) || "D"}
                            {user?.lastName?.charAt(0) || "U"}
                          </span>
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-white">
                          {user?.firstName || "Demo"} {user?.lastName || "User"}
                        </p>
                        <p className="text-sm text-white/60">
                          {user?.email || "demo@stockvision.com"}
                        </p>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02, x: 6 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleLogout}
                      className="flex items-center space-x-3 p-3 rounded-xl text-cyber-red hover:bg-cyber-red/10 border border-transparent hover:border-cyber-red/20 transition-all duration-300 w-full group relative overflow-hidden"
                    >
                      <motion.div className="absolute inset-0 bg-gradient-to-r from-cyber-red/0 to-cyber-red/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <motion.div
                        className="relative flex items-center space-x-3"
                        whileHover={{ x: 2 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 25,
                        }}
                      >
                        <LogOut className="h-5 w-5" />
                        <span className="font-medium">Logout</span>
                      </motion.div>
                    </motion.button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link to="/login" onClick={closeMobileMenu}>
                      <motion.div
                        whileHover={{ scale: 1.02, x: 4 }}
                        className="flex items-center space-x-3 p-3 rounded-xl text-white/80 hover:text-cyber-blue hover:bg-white/5 transition-all duration-200"
                      >
                        <LogIn className="h-5 w-5" />
                        <span className="font-medium">Sign In</span>
                      </motion.div>
                    </Link>

                    <Link to="/register" onClick={closeMobileMenu}>
                      <motion.div
                        whileHover={{ scale: 1.02, x: 4 }}
                        className="flex items-center space-x-3 p-3 rounded-xl bg-gradient-to-r from-cyber-blue to-cyber-purple text-white transition-all duration-200"
                      >
                        <UserPlus className="h-5 w-5" />
                        <span className="font-medium">Get Started</span>
                      </motion.div>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
