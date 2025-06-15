import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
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
} from "lucide-react";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/global-markets", label: "Markets", icon: Activity },
    { href: "/news", label: "News", icon: Newspaper },
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: BarChart3,
      authRequired: true,
    },
    {
      href: "/predict",
      label: "Predict",
      icon: TrendingUp,
      authRequired: true,
    },
  ];

  const productItems = [
    {
      href: "/features",
      label: "Features",
      icon: Star,
      description: "Comprehensive feature overview",
    },
    {
      href: "/pricing",
      label: "Pricing",
      icon: DollarSign,
      description: "Simple, transparent pricing",
    },
  ];

  const companyItems = [
    {
      href: "/about",
      label: "About",
      icon: Shield,
      description: "Learn about our mission and team",
    },
    {
      href: "/careers",
      label: "Careers",
      icon: User,
      description: "Join our growing team",
    },
    {
      href: "/privacy",
      label: "Privacy",
      icon: Shield,
      description: "Privacy policy and data protection",
    },
    {
      href: "/terms",
      label: "Terms",
      icon: BarChart3,
      description: "Terms of service and conditions",
    },
  ];

  const resourceItems = [
    {
      href: "/support",
      label: "Support",
      icon: MessageCircle,
      description: "Get help and answers",
    },
    {
      href: "/features",
      label: "Documentation",
      icon: BarChart3,
      description: "Learn how to use StockVision",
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

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-gray-700/30 shadow-2xl"
      >
        <div className="max-w-7xl mx-auto px-0 sm:px-1 lg:px-2">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-1.5 bg-cyber-blue/20 rounded-lg"
              >
                <TrendingUp className="h-6 w-6 text-cyber-blue" />
              </motion.div>
              <span className="text-lg font-bold text-white">
                Stock<span className="text-cyber-blue">Vision</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden 2xl:flex items-center space-x-1">
              {navItems.map((item) => {
                if (item.authRequired && !isAuthenticated) return null;

                const Icon = item.icon;
                const isActive = location.pathname === item.href;

                return (
                  <Link key={item.href} to={item.href}>
                    <div
                      className={cn(
                        "px-2 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1",
                        isActive
                          ? "bg-cyber-blue text-white"
                          : "text-white/80 hover:text-white hover:bg-white/10",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </div>
                  </Link>
                );
              })}

              {/* Products Dropdown */}
              <div className="relative">
                <motion.button
                  onMouseEnter={() => setIsProductsOpen(true)}
                  onMouseLeave={() => setIsProductsOpen(false)}
                  className="px-2 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1 text-white/80 hover:text-white hover:bg-white/10"
                >
                  <Star className="h-4 w-4" />
                  <span>Products</span>
                  <ChevronDown className="h-3 w-3" />
                </motion.button>

                <AnimatePresence>
                  {isProductsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      onMouseEnter={() => setIsProductsOpen(true)}
                      onMouseLeave={() => setIsProductsOpen(false)}
                      className="absolute top-full left-0 mt-2 w-72 bg-gray-900/95 backdrop-blur-md border border-gray-700/30 rounded-xl shadow-2xl z-50"
                    >
                      <div className="p-2">
                        {productItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link key={item.href} to={item.href}>
                              <motion.div
                                whileHover={{ scale: 1.02, x: 4 }}
                                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/10 transition-all duration-200"
                              >
                                <Icon className="h-5 w-5 text-cyber-blue mt-0.5" />
                                <div>
                                  <div className="text-white font-medium">
                                    {item.label}
                                  </div>
                                  <div className="text-white/60 text-sm">
                                    {item.description}
                                  </div>
                                </div>
                              </motion.div>
                            </Link>
                          );
                        })}
                      </div>

                      {/* Compact Auth Section for medium screens */}
                      <div className="hidden md:flex 2xl:hidden items-center space-x-1">
                        {isAuthenticated ? (
                          <div className="flex items-center space-x-1">
                            {/* User Profile Link - Compact */}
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
                              <div className="text-right hidden xl:block">
                                <div className="text-xs text-white font-medium whitespace-nowrap">
                                  {user?.firstName || "Demo"}
                                </div>
                                <div className="text-xs text-cyber-blue whitespace-nowrap">
                                  Free
                                </div>
                              </div>
                            </Link>
                            {/* Notifications - Compact */}
                            <NotificationsDropdown
                              isOpen={isNotificationsOpen}
                              onClose={() => setIsNotificationsOpen(false)}
                              onToggle={() =>
                                setIsNotificationsOpen(!isNotificationsOpen)
                              }
                            />

                            {/* Settings - Compact */}
                            <Link to="/settings">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-white/80 hover:text-white hover:bg-white/10 p-1.5"
                              >
                                <SettingsIcon className="h-3 w-3" />
                              </Button>
                            </Link>

                            {/* Logout - Compact */}
                            <Button
                              onClick={handleLogout}
                              variant="ghost"
                              size="sm"
                              className="text-white/70 hover:text-cyber-red hover:bg-cyber-red/10 p-1.5"
                            >
                              <LogOut className="h-3 w-3" />
                            </Button>
                          </div>
                        ) : (
                          <>
                            <Link to="/login">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-white/80 hover:text-cyber-blue hover:bg-cyber-blue/10 px-2 py-1 text-xs"
                              >
                                <LogIn className="h-3 w-3 mr-1" />
                                <span className="hidden xl:inline">
                                  Sign In
                                </span>
                              </Button>
                            </Link>

                            <Link to="/register">
                              <Button
                                size="sm"
                                className="bg-gradient-to-r from-cyber-blue to-cyber-purple hover:from-cyber-blue-dark hover:to-cyber-purple-dark text-white shadow-cyber px-2 py-1 text-xs"
                              >
                                <UserPlus className="h-3 w-3 mr-1" />
                                <span className="hidden xl:inline">
                                  Get Started
                                </span>
                              </Button>
                            </Link>
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Company Dropdown */}
              <div className="relative">
                <motion.button
                  onMouseEnter={() => setIsCompanyOpen(true)}
                  onMouseLeave={() => setIsCompanyOpen(false)}
                  className="px-2 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1 text-white/80 hover:text-white hover:bg-white/10"
                >
                  <Zap className="h-4 w-4" />
                  <span>Company</span>
                  <ChevronDown className="h-3 w-3" />
                </motion.button>

                <AnimatePresence>
                  {isCompanyOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      onMouseEnter={() => setIsCompanyOpen(true)}
                      onMouseLeave={() => setIsCompanyOpen(false)}
                      className="absolute top-full left-0 mt-2 w-72 bg-gray-900/95 backdrop-blur-md border border-gray-700/30 rounded-xl shadow-2xl z-50"
                    >
                      <div className="p-2">
                        {companyItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link key={item.href} to={item.href}>
                              <motion.div
                                whileHover={{ scale: 1.02, x: 4 }}
                                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/10 transition-all duration-200"
                              >
                                <Icon className="h-5 w-5 text-cyber-blue mt-0.5" />
                                <div>
                                  <div className="text-white font-medium">
                                    {item.label}
                                  </div>
                                  <div className="text-white/60 text-sm">
                                    {item.description}
                                  </div>
                                </div>
                              </motion.div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Resources Dropdown */}
              <div className="relative">
                <motion.button
                  onMouseEnter={() => setIsResourcesOpen(true)}
                  onMouseLeave={() => setIsResourcesOpen(false)}
                  className="px-2 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1 text-white/80 hover:text-white hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Resources</span>
                  <ChevronDown className="h-3 w-3" />
                </motion.button>

                <AnimatePresence>
                  {isResourcesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      onMouseEnter={() => setIsResourcesOpen(true)}
                      onMouseLeave={() => setIsResourcesOpen(false)}
                      className="absolute top-full left-0 mt-2 w-72 bg-gray-900/95 backdrop-blur-md border border-gray-700/30 rounded-xl shadow-2xl z-50"
                    >
                      <div className="p-2">
                        {resourceItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link key={item.href} to={item.href}>
                              <motion.div
                                whileHover={{ scale: 1.02, x: 4 }}
                                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/10 transition-all duration-200"
                              >
                                <Icon className="h-5 w-5 text-cyber-blue mt-0.5" />
                                <div>
                                  <div className="text-white font-medium">
                                    {item.label}
                                  </div>
                                  <div className="text-white/60 text-sm">
                                    {item.description}
                                  </div>
                                </div>
                              </motion.div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Compact Navigation for medium screens */}
            <div className="hidden md:flex 2xl:hidden items-center space-x-1">
              {/* Only essential nav items */}
              {navItems.slice(0, 3).map((item) => {
                if (item.authRequired && !isAuthenticated) return null;

                const Icon = item.icon;
                const isActive = location.pathname === item.href;

                return (
                  <Link key={item.href} to={item.href}>
                    <div
                      className={cn(
                        "px-2 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center space-x-1",
                        isActive
                          ? "bg-cyber-blue text-white"
                          : "text-white/80 hover:text-white hover:bg-white/10",
                      )}
                    >
                      <Icon className="h-3 w-3" />
                      <span className="hidden xl:inline">{item.label}</span>
                    </div>
                  </Link>
                );
              })}

              {/* Products Dropdown */}
              <div className="relative">
                <motion.button
                  onMouseEnter={() => setIsProductsOpen(true)}
                  onMouseLeave={() => setIsProductsOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1.5 text-white/80 hover:text-white hover:bg-white/10"
                >
                  <Star className="h-4 w-4" />
                  <span>Products</span>
                  <ChevronDown className="h-3 w-3" />
                </motion.button>

                <AnimatePresence>
                  {isProductsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      onMouseEnter={() => setIsProductsOpen(true)}
                      onMouseLeave={() => setIsProductsOpen(false)}
                      className="absolute top-full left-0 mt-2 w-72 bg-gray-900/95 backdrop-blur-md border border-gray-700/30 rounded-xl shadow-2xl z-50"
                    >
                      <div className="p-2">
                        {productItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link key={item.href} to={item.href}>
                              <motion.div
                                whileHover={{ scale: 1.02, x: 4 }}
                                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/10 transition-all duration-200"
                              >
                                <Icon className="h-5 w-5 text-cyber-blue mt-0.5" />
                                <div>
                                  <div className="text-white font-medium">
                                    {item.label}
                                  </div>
                                  <div className="text-white/60 text-sm">
                                    {item.description}
                                  </div>
                                </div>
                              </motion.div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Company Dropdown */}
              <div className="relative">
                <motion.button
                  onMouseEnter={() => setIsCompanyOpen(true)}
                  onMouseLeave={() => setIsCompanyOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1.5 text-white/80 hover:text-white hover:bg-white/10"
                >
                  <Zap className="h-4 w-4" />
                  <span>Company</span>
                  <ChevronDown className="h-3 w-3" />
                </motion.button>

                <AnimatePresence>
                  {isCompanyOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      onMouseEnter={() => setIsCompanyOpen(true)}
                      onMouseLeave={() => setIsCompanyOpen(false)}
                      className="absolute top-full left-0 mt-2 w-72 bg-gray-900/95 backdrop-blur-md border border-gray-700/30 rounded-xl shadow-2xl z-50"
                    >
                      <div className="p-2">
                        {companyItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link key={item.href} to={item.href}>
                              <motion.div
                                whileHover={{ scale: 1.02, x: 4 }}
                                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/10 transition-all duration-200"
                              >
                                <Icon className="h-5 w-5 text-cyber-blue mt-0.5" />
                                <div>
                                  <div className="text-white font-medium">
                                    {item.label}
                                  </div>
                                  <div className="text-white/60 text-sm">
                                    {item.description}
                                  </div>
                                </div>
                              </motion.div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Resources Dropdown */}
              <div className="relative">
                <motion.button
                  onMouseEnter={() => setIsResourcesOpen(true)}
                  onMouseLeave={() => setIsResourcesOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1.5 text-white/80 hover:text-white hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Resources</span>
                  <ChevronDown className="h-3 w-3" />
                </motion.button>

                <AnimatePresence>
                  {isResourcesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      onMouseEnter={() => setIsResourcesOpen(true)}
                      onMouseLeave={() => setIsResourcesOpen(false)}
                      className="absolute top-full left-0 mt-2 w-72 bg-gray-900/95 backdrop-blur-md border border-gray-700/30 rounded-xl shadow-2xl z-50"
                    >
                      <div className="p-2">
                        {resourceItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link key={item.href} to={item.href}>
                              <motion.div
                                whileHover={{ scale: 1.02, x: 4 }}
                                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/10 transition-all duration-200"
                              >
                                <Icon className="h-5 w-5 text-cyber-blue mt-0.5" />
                                <div>
                                  <div className="text-white font-medium">
                                    {item.label}
                                  </div>
                                  <div className="text-white/60 text-sm">
                                    {item.description}
                                  </div>
                                </div>
                              </motion.div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Auth Section */}
            <div className="hidden 2xl:flex items-center space-x-1">
              {isAuthenticated ? (
                <div className="flex items-center space-x-1">
                  {/* User Profile Link */}
                  <Link
                    to="/profile"
                    className="flex items-center space-x-2 hover:bg-white/10 rounded-lg p-2 transition-colors mr-3"
                  >
                    {user?.avatar ? (
                      <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border-2 border-cyber-blue/30">
                        <img
                          src={user.avatar}
                          alt={`${user.firstName} ${user.lastName}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-8 h-8 bg-gradient-to-br from-cyber-blue to-cyber-purple rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm font-semibold">
                          {user?.firstName?.charAt(0) || "D"}
                          {user?.lastName?.charAt(0) || "U"}
                        </span>
                      </div>
                    )}
                    <div className="text-right hidden xl:block">
                      <div className="text-xs text-white font-medium whitespace-nowrap">
                        {user?.firstName || "Demo"}
                      </div>
                      <div className="text-xs text-cyber-blue whitespace-nowrap">
                        Free
                      </div>
                    </div>
                  </Link>

                  {/* Notifications */}
                  <NotificationsDropdown
                    isOpen={isNotificationsOpen}
                    onClose={() => setIsNotificationsOpen(false)}
                    onToggle={() =>
                      setIsNotificationsOpen(!isNotificationsOpen)
                    }
                  />

                  {/* Settings */}
                  <Link to="/settings">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white/80 hover:text-white hover:bg-white/10 px-2 py-1"
                    >
                      <SettingsIcon className="h-4 w-4" />
                    </Button>
                  </Link>

                  {/* Refresh Data */}
                  <Button
                    size="sm"
                    onClick={() => window.location.reload()}
                    className="bg-cyber-blue hover:bg-cyber-blue-dark text-white px-2 py-1 text-xs"
                  >
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Refresh Data
                  </Button>

                  {/* Logout */}
                  <Button
                    onClick={handleLogout}
                    variant="ghost"
                    size="sm"
                    className="text-white/70 hover:text-cyber-red hover:bg-cyber-red/10 px-2 py-1"
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <>
                  <Link to="/login">
                    <Button
                      variant="ghost"
                      size="sm"
                      className={cn(
                        "transition-colors",
                        theme === "dark"
                          ? "text-white/80 hover:text-cyber-blue hover:bg-cyber-blue/10"
                          : "text-gray-800 hover:text-cyber-blue hover:bg-cyber-blue/10",
                      )}
                    >
                      <LogIn className="h-4 w-4 mr-2" />
                      Sign In
                    </Button>
                  </Link>

                  <Link to="/register">
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-cyber-blue to-cyber-purple hover:from-cyber-blue-dark hover:to-cyber-purple-dark text-white shadow-cyber"
                    >
                      <UserPlus className="h-4 w-4 mr-2" />
                      Get Started
                    </Button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleMobileMenu}
              className={cn(
                "md:hidden p-2 rounded-xl transition-colors",
                theme === "dark"
                  ? "text-white/80 hover:text-cyber-blue hover:bg-white/10"
                  : "text-gray-900 hover:text-cyber-blue hover:bg-gray-100",
              )}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={cn(
              "md:hidden fixed top-16 left-0 right-0 z-40 backdrop-blur-md border-b",
              theme === "dark"
                ? "bg-cyber-black/95 border-cyber-blue/20"
                : "bg-white/95 border-gray-200/50",
            )}
          >
            <div className="max-w-7xl mx-auto px-4 py-6 space-y-3">
              {/* Main Navigation */}
              {navItems.map((item) => {
                if (item.authRequired && !isAuthenticated) return null;

                const Icon = item.icon;
                const isActive = location.pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={closeMobileMenu}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02, x: 4 }}
                      className={cn(
                        "flex items-center space-x-3 p-3 rounded-xl transition-all duration-200",
                        isActive
                          ? "bg-cyber-blue text-white"
                          : theme === "dark"
                            ? "text-white/80 hover:text-cyber-blue hover:bg-white/10"
                            : "text-gray-700 hover:text-cyber-blue hover:bg-gray-100",
                      )}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </motion.div>
                  </Link>
                );
              })}

              {/* Auth Section */}
              <div
                className={cn(
                  "border-t pt-4",
                  theme === "dark" ? "border-white/10" : "border-gray-200",
                )}
              >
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
                        <p
                          className={cn(
                            "font-medium transition-colors duration-300",
                            theme === "dark" ? "text-white" : "text-gray-900",
                          )}
                        >
                          {user?.firstName || "Demo"} {user?.lastName || "User"}
                        </p>
                        <p
                          className={cn(
                            "text-sm transition-colors duration-300",
                            theme === "dark"
                              ? "text-white/60"
                              : "text-gray-600",
                          )}
                        >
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
                      <div className="absolute inset-0 bg-gradient-to-r from-cyber-red/0 to-cyber-red/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
                        className={cn(
                          "flex items-center space-x-3 p-3 rounded-xl transition-all duration-200",
                          theme === "dark"
                            ? "text-white/80 hover:text-cyber-blue hover:bg-white/10"
                            : "text-gray-700 hover:text-cyber-blue hover:bg-gray-100",
                        )}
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
