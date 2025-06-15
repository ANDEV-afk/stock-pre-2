import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import EnhancedStockChart from "@/components/EnhancedStockChart";
import IndicesDashboard from "@/components/IndicesDashboard";
import ApiStatusNotification from "@/components/ApiStatusNotification";
import PriceAlertModal from "@/components/PriceAlertModal";
import WatchlistModal from "@/components/WatchlistModal";
import AlertsSidebar from "@/components/AlertsSidebar";
import TimeIntervalSelector from "@/components/TimeIntervalSelector";
import StockNews from "@/components/StockNews";
import Settings from "@/components/Settings";
import RiskAssessment from "@/components/RiskAssessment";
import DashboardFooter from "@/components/DashboardFooter";
import ActiveAlertsModal from "@/components/ActiveAlertsModal";
import RiskAssessmentModal from "@/components/RiskAssessmentModal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/contexts/AuthContext";
import { usePayment } from "@/contexts/PaymentContext";
import { useTheme } from "@/contexts/ThemeContext";
import { formatChartData } from "@/lib/api";
import { demoDataService } from "@/lib/demo-data-service";
import { apiService } from "@/lib/api-service";
import { realtimeService, indexService } from "@/lib/realtime-service";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  Activity,
  Target,
  Eye,
  Bell,
  Settings as SettingsIcon,
  Plus,
  Minus,
  RefreshCw,
  AlertTriangle,
  Users,
  TrendingUpIcon,
  PieChart,
  Calendar,
  Star,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Wallet,
  Clock,
  Shield,
  Globe,
  Trash2,
  Edit3,
  Filter,
  Search,
  Download,
  Upload,
  Share,
  Bookmark,
  Heart,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Position {
  id: string;
  symbol: string;
  name: string;
  shares: number;
  avgPrice: number;
  currentPrice: number;
  value: number;
  dayChange: number;
  dayChangePercent: number;
  totalGain: number;
  totalGainPercent: number;
  addedAt: Date;
  type: "long" | "short";
}

interface WatchlistItem {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  addedAt: Date;
}

interface Alert {
  id: string;
  symbol: string;
  condition: string;
  targetPrice: number;
  status: "active" | "triggered" | "paused";
  createdAt: Date;
  triggeredAt?: Date;
}

type TimeframeType = "1D" | "1W" | "1M" | "3M" | "6M" | "1Y";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { hasActivePlan } = usePayment();
  const { theme } = useTheme();
  const { scrollY } = useScroll();

  // Framer-style scroll animations
  const heroY = useTransform(scrollY, [0, 300], [0, -50]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.8]);

  // State management
  const [selectedStock, setSelectedStock] = useState("NVDA");
  const [currentCompanyIndex, setCurrentCompanyIndex] = useState(0);
  const [timeframe, setTimeframe] = useState<TimeframeType>("1M");
  const [showPriceAlertModal, setShowPriceAlertModal] = useState(false);
  const [showWatchlistModal, setShowWatchlistModal] = useState(false);
  const [showApiNotification, setShowApiNotification] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showAddPosition, setShowAddPosition] = useState(false);
  const [showActiveAlertsModal, setShowActiveAlertsModal] = useState(false);
  const [showRiskAssessmentModal, setShowRiskAssessmentModal] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  // Data states
  const [positions, setPositions] = useState<Position[]>([
    {
      id: "1",
      symbol: "NVDA",
      name: "NVIDIA Corporation",
      shares: 100,
      avgPrice: 520.0,
      currentPrice: 721.33,
      value: 72133,
      dayChange: 15.2,
      dayChangePercent: 2.15,
      totalGain: 20133,
      totalGainPercent: 38.7,
      addedAt: new Date("2024-01-15"),
      type: "long",
    },
    {
      id: "2",
      symbol: "TSLA",
      name: "Tesla Inc.",
      shares: 50,
      avgPrice: 180.0,
      currentPrice: 242.68,
      value: 12134,
      dayChange: -5.32,
      dayChangePercent: -2.14,
      totalGain: 3134,
      totalGainPercent: 34.8,
      addedAt: new Date("2024-02-01"),
      type: "long",
    },
    {
      id: "3",
      symbol: "AAPL",
      name: "Apple Inc.",
      shares: 200,
      avgPrice: 150.0,
      currentPrice: 175.43,
      value: 35086,
      dayChange: 2.15,
      dayChangePercent: 1.24,
      totalGain: 5086,
      totalGainPercent: 16.9,
      addedAt: new Date("2024-01-10"),
      type: "long",
    },
  ]);

  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([
    {
      id: "1",
      symbol: "GOOGL",
      name: "Alphabet Inc.",
      price: 138.21,
      change: 2.45,
      changePercent: 1.81,
      addedAt: new Date("2024-01-20"),
    },
    {
      id: "2",
      symbol: "MSFT",
      name: "Microsoft Corporation",
      price: 378.85,
      change: -1.23,
      changePercent: -0.32,
      addedAt: new Date("2024-01-25"),
    },
    {
      id: "3",
      symbol: "AMZN",
      name: "Amazon.com Inc.",
      price: 144.78,
      change: 5.67,
      changePercent: 4.08,
      addedAt: new Date("2024-02-01"),
    },
    {
      id: "4",
      symbol: "META",
      name: "Meta Platforms Inc.",
      price: 303.67,
      change: -8.12,
      changePercent: -2.6,
      addedAt: new Date("2024-02-05"),
    },
  ]);

  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "1",
      symbol: "TSLA",
      condition: "Price above $250",
      targetPrice: 250,
      status: "active",
      createdAt: new Date("2024-01-15"),
    },
    {
      id: "2",
      symbol: "AAPL",
      condition: "Price below $170",
      targetPrice: 170,
      status: "triggered",
      createdAt: new Date("2024-01-20"),
      triggeredAt: new Date("2024-02-01"),
    },
    {
      id: "3",
      symbol: "NVDA",
      condition: "Price above $750",
      targetPrice: 750,
      status: "active",
      createdAt: new Date("2024-02-01"),
    },
  ]);

  const [realtimeData, setRealtimeData] = useState<any>(null);
  const [marketIndicesData, setMarketIndicesData] = useState<any[]>([]);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [newPosition, setNewPosition] = useState({
    symbol: "",
    shares: 0,
    price: 0,
    type: "long" as "long" | "short",
  });

  // Chart data state
  const [chartData, setChartData] = useState<any[]>([]);
  const [isLoadingChart, setIsLoadingChart] = useState(false);
  const [currentStockInfo, setCurrentStockInfo] = useState({
    currentPrice: 721.33,
    change: 15.2,
    changePercent: 2.15,
    high24h: 735.5,
    low24h: 705.8,
    volume24h: 45230000,
  });

  // Featured companies
  const featuredCompanies = [
    { symbol: "NVDA", name: "NVIDIA Corporation" },
    { symbol: "TSLA", name: "Tesla Inc." },
    { symbol: "AAPL", name: "Apple Inc." },
    { symbol: "GOOGL", name: "Alphabet Inc." },
    { symbol: "MSFT", name: "Microsoft Corporation" },
    { symbol: "AMZN", name: "Amazon.com Inc." },
  ];

  // Framer-style animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const cardHoverVariants = {
    hover: {
      scale: 1.02,
      y: -4,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
      },
    },
  };

  // Check authentication
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    setShowApiNotification(true);

    // Initialize real-time data services
    const unsubscribeRealtime = realtimeService.subscribe((data) => {
      setRealtimeData(data);
      setLastUpdate(new Date());
    });

    const unsubscribeIndices = indexService.subscribe((data) => {
      setMarketIndicesData(data);
    });

    realtimeService.startUpdates(5000);
    indexService.startUpdates(10000);

    return () => {
      unsubscribeRealtime();
      unsubscribeIndices();
      realtimeService.stopUpdates();
      indexService.stopUpdates();
    };
  }, [isAuthenticated, navigate]);

  // Fetch stock data
  const fetchStockData = async (symbol: string, interval: string) => {
    setIsLoadingChart(true);
    try {
      const response = await demoDataService.getStockData(symbol, interval);

      const formattedData = response.data.map((item: any) => ({
        time: item.time,
        price: item.close,
        volume: item.volume,
        high: item.high,
        low: item.low,
        open: item.open,
        close: item.close,
      }));

      setChartData(formattedData);
      setCurrentStockInfo({
        currentPrice: response.currentPrice,
        change: response.change,
        changePercent: response.changePercent,
        high24h: response.high24h,
        low24h: response.low24h,
        volume24h: response.volume24h,
      });
    } catch (error) {
      console.error("Error fetching stock data:", error);
      setChartData([]);
    } finally {
      setIsLoadingChart(false);
    }
  };

  useEffect(() => {
    if (selectedStock) {
      fetchStockData(selectedStock, timeframe);
    }
  }, [selectedStock, timeframe]);

  const handleTimeframeChange = (interval: typeof timeframe) => {
    setTimeframe(interval);
    if (selectedStock) {
      fetchStockData(selectedStock, interval);
    }
  };

  // Real-time price updates
  useEffect(() => {
    if (!selectedStock) return;

    const updateRealTimePrice = async () => {
      try {
        const realtimeData = demoDataService.getRealtimePrice(selectedStock);
        setCurrentStockInfo((prev) => ({
          ...prev,
          currentPrice: realtimeData.price,
          change: realtimeData.change,
          changePercent: realtimeData.changePercent,
        }));
      } catch (error) {
        console.error("Error updating real-time price:", error);
      }
    };

    updateRealTimePrice();
    const interval = setInterval(updateRealTimePrice, 5000);

    return () => clearInterval(interval);
  }, [selectedStock]);

  // Calculate portfolio metrics
  const portfolioValue = positions.reduce((sum, pos) => sum + pos.value, 0);
  const totalGain = positions.reduce((sum, pos) => sum + pos.totalGain, 0);
  const totalGainPercent =
    portfolioValue > 0 ? (totalGain / (portfolioValue - totalGain)) * 100 : 0;

  const handleRemovePosition = (id: string) => {
    setPositions((prev) => prev.filter((pos) => pos.id !== id));
  };

  const handleRemoveFromWatchlist = (id: string) => {
    setWatchlist((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDeleteAlert = (id: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== id));
  };

  return (
    <div
      className={cn(
        "min-h-screen transition-colors duration-300 relative overflow-hidden",
        theme === "dark"
          ? "bg-gradient-to-br from-cyber-black via-cyber-dark to-cyber-black"
          : "bg-gradient-to-br from-white via-gray-50 to-white",
      )}
    >
      <Navigation />

      {/* API Notification */}
      <AnimatePresence>
        {showApiNotification && (
          <ApiStatusNotification
            message="Real-time data updates active! Live market data refreshing every 5 seconds."
            onClose={() => setShowApiNotification(false)}
          />
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        {/* Attractive Trading Dashboard Header */}
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12 relative"
        >
          <div className="relative inline-block">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-green-600/20 blur-3xl rounded-full"
            />
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent mb-4"
            >
              Trading Dashboard
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto mb-6"
          >
            Advanced portfolio management with real-time analytics and
            AI-powered insights
          </motion.p>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
            className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-4 py-2"
          >
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-green-400 font-medium">
              Live Market Data
            </span>
          </motion.div>
        </motion.div>

        {/* Portfolio Overview Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {[
            {
              title: "Portfolio Value",
              value: `$${portfolioValue.toLocaleString()}`,
              change: `${totalGain >= 0 ? "+" : ""}$${totalGain.toFixed(2)}`,
              changePercent: `${totalGainPercent.toFixed(2)}%`,
              icon: DollarSign,
              color: "blue",
              isPositive: totalGain >= 0,
            },
            {
              title: "Active Positions",
              value: positions.length.toString(),
              change: "+2 this week",
              changePercent: "",
              icon: BarChart3,
              color: "purple",
              isPositive: true,
            },
            {
              title: "Watchlist Items",
              value: watchlist.length.toString(),
              change: "+1 today",
              changePercent: "",
              icon: Eye,
              color: "green",
              isPositive: true,
            },
            {
              title: "Active Alerts",
              value: alerts
                .filter((a) => a.status === "active")
                .length.toString(),
              change: "2 triggered",
              changePercent: "",
              icon: Bell,
              color: "red",
              isPositive: false,
            },
          ].map((card, index) => (
            <motion.div
              key={card.title}
              variants={itemVariants}
              whileHover={cardHoverVariants.hover}
              className="bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-2xl p-6 shadow-2xl relative overflow-hidden group"
            >
              <motion.div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      card.color === "blue" && "bg-blue-500/20",
                      card.color === "purple" && "bg-purple-500/20",
                      card.color === "green" && "bg-green-500/20",
                      card.color === "red" && "bg-red-500/20",
                    )}
                  >
                    <card.icon
                      className={cn(
                        "h-6 w-6",
                        card.color === "blue" && "text-blue-400",
                        card.color === "purple" && "text-purple-400",
                        card.color === "green" && "text-green-400",
                        card.color === "red" && "text-red-400",
                      )}
                    />
                  </div>
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center cursor-pointer"
                  >
                    <MoreHorizontal className="h-4 w-4 text-gray-400" />
                  </motion.div>
                </div>
                <h3 className="text-sm text-gray-400 mb-2">{card.title}</h3>
                <div className="space-y-1">
                  <motion.div
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.5, type: "spring" }}
                    className="text-3xl font-bold text-white"
                  >
                    {card.value}
                  </motion.div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={cn(
                        "text-sm font-medium",
                        card.isPositive ? "text-green-400" : "text-red-400",
                      )}
                    >
                      {card.change}
                    </span>
                    {card.changePercent && (
                      <span
                        className={cn(
                          "text-xs",
                          card.isPositive ? "text-green-400" : "text-red-400",
                        )}
                      >
                        ({card.changePercent})
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Professional Dashboard Layout */}
        <div className="grid grid-cols-12 gap-6 mb-8">
          {/* Main Chart Area - 8 columns */}
          <div className="col-span-12 lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-2xl p-6 shadow-2xl"
            >
              {/* Stock Selection */}
              <div className="mb-6">
                <div className="flex items-center space-x-2 mb-4">
                  <h3 className="text-lg font-semibold text-gray-300">
                    {featuredCompanies[currentCompanyIndex].name}
                  </h3>
                  <Badge className="bg-blue-500/20 text-blue-400 border border-blue-500/40 px-2 py-1">
                    Live Data
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                  {featuredCompanies.map((company, index) => (
                    <motion.button
                      key={company.symbol}
                      onClick={() => {
                        setSelectedStock(company.symbol);
                        setCurrentCompanyIndex(index);
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200",
                        selectedStock === company.symbol
                          ? "bg-blue-500 text-white shadow-lg"
                          : "bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-600/30",
                      )}
                    >
                      {company.symbol}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Chart Component */}
              <div className="min-h-[500px]">
                <EnhancedStockChart
                  symbol={selectedStock}
                  data={chartData}
                  currentPrice={currentStockInfo.currentPrice}
                  change={currentStockInfo.change}
                  changePercent={currentStockInfo.changePercent}
                  high24h={currentStockInfo.high24h}
                  low24h={currentStockInfo.low24h}
                  volume24h={currentStockInfo.volume24h}
                  isLoading={isLoadingChart}
                  className="h-full"
                  onTimeframeChange={handleTimeframeChange}
                />
              </div>
            </motion.div>
          </div>

          {/* Sidebar - 4 columns */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            {/* Active Alerts Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-2xl p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Bell className="h-5 w-5 text-red-400" />
                  <h3 className="text-lg font-bold text-white">
                    Active Alerts
                  </h3>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs font-medium">
                    {alerts.filter((a) => a.status === "active").length} Active
                  </span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                {alerts.slice(0, 2).map((alert) => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between p-2 bg-gray-800/40 rounded-lg"
                  >
                    <div className="flex items-center space-x-2">
                      <div
                        className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          alert.status === "active"
                            ? "bg-red-400"
                            : "bg-yellow-400",
                        )}
                      />
                      <span className="text-xs text-gray-300">
                        {alert.symbol}{" "}
                        {alert.condition.includes("above") ? ">" : "<"} $
                        {alert.targetPrice}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "text-xs font-medium",
                        alert.status === "active"
                          ? "text-red-400"
                          : "text-yellow-400",
                      )}
                    >
                      {alert.status === "active" ? "Active" : "Triggered"}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.button
                onClick={() => setShowActiveAlertsModal(true)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-400 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <AlertTriangle className="h-4 w-4" />
                <span>Manage Alerts</span>
              </motion.button>
            </motion.div>

            {/* Risk Assessment Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-2xl p-4 shadow-2xl cursor-pointer hover:bg-gray-800/60 transition-all duration-200"
              onClick={() => setShowRiskAssessmentModal(true)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-yellow-400" />
                  <h3 className="text-lg font-bold text-white">
                    Risk Assessment
                  </h3>
                </div>
                <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-lg text-sm font-medium border border-yellow-500/40">
                  Medium
                </span>
              </div>

              <p className="text-xs text-gray-400 mb-4">
                Real-time analysis for {selectedStock}
              </p>

              <div className="grid grid-cols-2 gap-2">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-gray-800/40 rounded-lg p-3 text-center"
                >
                  <div className="text-xs text-gray-400 mb-1">Volatility</div>
                  <div className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-medium">
                    Low
                  </div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-gray-800/40 rounded-lg p-3 text-center"
                >
                  <div className="text-xs text-gray-400 mb-1">Liquidity</div>
                  <div className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs font-medium">
                    High
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Enhanced Functional Tabs Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-8"
        >
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-5 bg-gray-800/50 border border-gray-700/50 rounded-xl p-1">
              {[
                { value: "overview", label: "Overview", icon: BarChart3 },
                { value: "positions", label: "Positions", icon: Wallet },
                { value: "trading", label: "Trading", icon: TrendingUp },
                { value: "watchlist", label: "Watchlist", icon: Eye },
                { value: "alerts", label: "Alerts", icon: Bell },
              ].map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="data-[state=active]:bg-blue-500 data-[state=active]:text-white flex items-center space-x-2 relative overflow-hidden group"
                >
                  <tab.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  {activeTab === tab.value && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-blue-500 rounded-lg -z-10"
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  )}
                </TabsTrigger>
              ))}
            </TabsList>

            <AnimatePresence mode="wait">
              <TabsContent value="overview" className="space-y-8">
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <IndicesDashboard />
                </motion.div>
              </TabsContent>

              <TabsContent value="positions" className="space-y-8">
                <motion.div
                  key="positions"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white">
                      Your Positions
                    </h3>
                    <Button
                      onClick={() => setShowAddPosition(true)}
                      className="bg-blue-500 hover:bg-blue-600 text-white"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Position
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {positions.map((position, index) => (
                      <motion.div
                        key={position.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={cardHoverVariants.hover}
                        className="flex items-center justify-between p-4 bg-gray-800/40 rounded-xl border border-gray-700/30 hover:border-gray-600/50 transition-all"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                            <span className="text-blue-400 font-bold text-sm">
                              {position.symbol}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">
                              {position.symbol}
                            </h4>
                            <p className="text-sm text-gray-400">
                              {position.name}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-6">
                          <div className="text-right">
                            <p className="text-sm text-gray-400">Shares</p>
                            <p className="font-semibold text-white">
                              {position.shares}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-400">Avg Price</p>
                            <p className="font-semibold text-white">
                              ${position.avgPrice}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-400">Current</p>
                            <p className="font-semibold text-white">
                              ${position.currentPrice}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-400">Total Gain</p>
                            <p
                              className={cn(
                                "font-semibold",
                                position.totalGain >= 0
                                  ? "text-green-400"
                                  : "text-red-400",
                              )}
                            >
                              {position.totalGain >= 0 ? "+" : ""}$
                              {position.totalGain.toFixed(2)}
                            </p>
                            <p
                              className={cn(
                                "text-sm",
                                position.totalGain >= 0
                                  ? "text-green-400"
                                  : "text-red-400",
                              )}
                            >
                              ({position.totalGainPercent.toFixed(2)}%)
                            </p>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleRemovePosition(position.id)}
                            className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="trading" className="space-y-8">
                <motion.div
                  key="trading"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-2xl p-6"
                >
                  <h3 className="text-xl font-bold text-white mb-6">
                    Trading Terminal
                  </h3>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-white">
                        Quick Trade
                      </h4>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-gray-400">Symbol</Label>
                          <Input
                            placeholder="Enter symbol (e.g., AAPL)"
                            className="bg-gray-800/50 border-gray-700 text-white"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-gray-400">Quantity</Label>
                            <Input
                              type="number"
                              placeholder="100"
                              className="bg-gray-800/50 border-gray-700 text-white"
                            />
                          </div>
                          <div>
                            <Label className="text-gray-400">Price</Label>
                            <Input
                              type="number"
                              placeholder="Market"
                              className="bg-gray-800/50 border-gray-700 text-white"
                            />
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button className="flex-1 bg-green-500 hover:bg-green-600 text-white">
                            Buy
                          </Button>
                          <Button className="flex-1 bg-red-500 hover:bg-red-600 text-white">
                            Sell
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-white">
                        Order Book
                      </h4>
                      <div className="bg-gray-800/30 rounded-xl p-4">
                        <div className="grid grid-cols-3 gap-4 text-sm text-gray-400 mb-2">
                          <span>Price</span>
                          <span>Size</span>
                          <span>Total</span>
                        </div>
                        {[1, 2, 3, 4, 5].map((i) => (
                          <div
                            key={i}
                            className="grid grid-cols-3 gap-4 text-sm py-1"
                          >
                            <span className="text-red-400">$721.{30 + i}</span>
                            <span className="text-white">{100 * i}</span>
                            <span className="text-gray-400">
                              ${(721.3 * 100 * i).toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="watchlist" className="space-y-8">
                <motion.div
                  key="watchlist"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white">Watchlist</h3>
                    <Button
                      onClick={() => setShowWatchlistModal(true)}
                      className="bg-blue-500 hover:bg-blue-600 text-white"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Stock
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {watchlist.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={cardHoverVariants.hover}
                        className="flex items-center justify-between p-4 bg-gray-800/40 rounded-xl border border-gray-700/30 hover:border-gray-600/50 transition-all"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                            <span className="text-purple-400 font-bold text-sm">
                              {item.symbol}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">
                              {item.symbol}
                            </h4>
                            <p className="text-sm text-gray-400">{item.name}</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-6">
                          <div className="text-right">
                            <p className="font-semibold text-white">
                              ${item.price}
                            </p>
                            <div className="flex items-center space-x-1">
                              {item.change >= 0 ? (
                                <ArrowUpRight className="h-3 w-3 text-green-400" />
                              ) : (
                                <ArrowDownRight className="h-3 w-3 text-red-400" />
                              )}
                              <span
                                className={cn(
                                  "text-sm",
                                  item.change >= 0
                                    ? "text-green-400"
                                    : "text-red-400",
                                )}
                              >
                                {item.change >= 0 ? "+" : ""}
                                {item.change.toFixed(2)} (
                                {item.changePercent.toFixed(2)}%)
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"
                            >
                              <Star className="h-4 w-4" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleRemoveFromWatchlist(item.id)}
                              className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                            >
                              <Trash2 className="h-4 w-4" />
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="alerts" className="space-y-8">
                <motion.div
                  key="alerts"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-2xl p-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white">
                      Price Alerts
                    </h3>
                    <Button
                      onClick={() => setShowPriceAlertModal(true)}
                      className="bg-blue-500 hover:bg-blue-600 text-white"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Create Alert
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {alerts.map((alert, index) => (
                      <motion.div
                        key={alert.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={cardHoverVariants.hover}
                        className="flex items-center justify-between p-4 bg-gray-800/40 rounded-xl border border-gray-700/30 hover:border-gray-600/50 transition-all"
                      >
                        <div className="flex items-center space-x-4">
                          <div
                            className={cn(
                              "w-12 h-12 rounded-xl flex items-center justify-center",
                              alert.status === "active"
                                ? "bg-green-500/20"
                                : alert.status === "triggered"
                                  ? "bg-yellow-500/20"
                                  : "bg-gray-500/20",
                            )}
                          >
                            <Bell
                              className={cn(
                                "h-5 w-5",
                                alert.status === "active"
                                  ? "text-green-400"
                                  : alert.status === "triggered"
                                    ? "text-yellow-400"
                                    : "text-gray-400",
                              )}
                            />
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">
                              {alert.symbol}
                            </h4>
                            <p className="text-sm text-gray-400">
                              {alert.condition}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-6">
                          <div className="text-right">
                            <p className="text-sm text-gray-400">Target</p>
                            <p className="font-semibold text-white">
                              ${alert.targetPrice}
                            </p>
                          </div>
                          <Badge
                            className={cn(
                              "capitalize",
                              alert.status === "active"
                                ? "bg-green-500/20 text-green-400 border-green-500/40"
                                : alert.status === "triggered"
                                  ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/40"
                                  : "bg-gray-500/20 text-gray-400 border-gray-500/40",
                            )}
                          >
                            {alert.status}
                          </Badge>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleDeleteAlert(alert.id)}
                            className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </motion.div>

        <DashboardFooter />

        {/* Modals */}
        <ActiveAlertsModal
          isOpen={showActiveAlertsModal}
          onClose={() => setShowActiveAlertsModal(false)}
          symbol={selectedStock}
        />

        <RiskAssessmentModal
          isOpen={showRiskAssessmentModal}
          onClose={() => setShowRiskAssessmentModal(false)}
          symbol={selectedStock}
          onSetPriceAlert={() => {
            setShowRiskAssessmentModal(false);
            setShowPriceAlertModal(true);
          }}
          onAddToWatchlist={() => {
            setShowRiskAssessmentModal(false);
            setShowWatchlistModal(true);
          }}
        />

        {showPriceAlertModal && (
          <PriceAlertModal
            isOpen={showPriceAlertModal}
            onClose={() => setShowPriceAlertModal(false)}
            symbol={selectedStock}
          />
        )}

        {showWatchlistModal && (
          <WatchlistModal
            isOpen={showWatchlistModal}
            onClose={() => setShowWatchlistModal(false)}
          />
        )}

        {showSettings && (
          <Settings
            isOpen={showSettings}
            onClose={() => setShowSettings(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
