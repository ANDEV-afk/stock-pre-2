import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  Zap,
  Calendar,
  TrendingUp,
  TrendingDown,
  Activity,
  BarChart3,
  DollarSign,
  Percent,
  Clock,
  Shield,
  Target,
  Info,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface RiskMetric {
  id: string;
  label: string;
  value: "Low" | "Medium" | "High";
  description: string;
  impact: number; // 1-5 scale
  changeFromLastWeek?: number;
  trend?: "up" | "down" | "stable";
}

interface RiskAssessmentProps {
  symbol: string;
  onSetPriceAlert?: () => void;
  onAddToWatchlist?: () => void;
  className?: string;
}

const RiskAssessment = ({
  symbol,
  onSetPriceAlert,
  onAddToWatchlist,
  className,
}: RiskAssessmentProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [animationComplete, setAnimationComplete] = useState(false);

  // Enhanced risk data with more metrics
  const getRiskMetrics = (symbol: string): RiskMetric[] => {
    const baseMetrics = [
      {
        id: "volatility",
        label: "Volatility",
        value: "Low" as const,
        description: "Price fluctuation in recent trading sessions",
        impact: 2,
        changeFromLastWeek: -0.3,
        trend: "down" as const,
      },
      {
        id: "market-risk",
        label: "Market Risk",
        value: "Medium" as const,
        description: "Overall market conditions and systematic risk",
        impact: 3,
        changeFromLastWeek: 0.1,
        trend: "up" as const,
      },
      {
        id: "liquidity",
        label: "Liquidity",
        value: "High" as const,
        description: "Ease of buying/selling without affecting price",
        impact: 4,
        changeFromLastWeek: 0.0,
        trend: "stable" as const,
      },
    ];

    // Customize based on symbol
    if (symbol === "TSLA") {
      baseMetrics[0].value = "High";
      baseMetrics[0].impact = 5;
      baseMetrics[0].changeFromLastWeek = 0.8;
      baseMetrics[0].trend = "up";
    } else if (symbol === "AAPL") {
      baseMetrics[0].value = "Low";
      baseMetrics[0].impact = 2;
      baseMetrics[1].value = "Low";
      baseMetrics[1].impact = 2;
      baseMetrics[2].impact = 2;
    } else if (symbol === "NVDA") {
      baseMetrics[0].value = "High";
      baseMetrics[0].impact = 4;
      baseMetrics[1].value = "Medium";
      baseMetrics[1].impact = 3;
    }

    return baseMetrics;
  };

  const riskMetrics = getRiskMetrics(symbol);

  const getRiskColor = (value: string) => {
    switch (value) {
      case "Low":
        return "bg-green-500/20 text-green-400 border-green-500/40";
      case "Medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/40";
      case "High":
        return "bg-red-500/20 text-red-400 border-red-500/40";
      default:
        return "bg-blue-500/20 text-blue-400 border-blue-500/40";
    }
  };

  const getRiskIcon = (id: string) => {
    switch (id) {
      case "volatility":
        return Activity;
      case "market-risk":
        return TrendingUp;
      case "liquidity":
        return BarChart3;
      default:
        return AlertTriangle;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return TrendingUp;
      case "down":
        return TrendingDown;
      default:
        return Activity;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-red-400";
      case "down":
        return "text-green-400";
      default:
        return "text-gray-400";
    }
  };

  const overallRiskScore =
    riskMetrics.reduce((sum, metric) => sum + metric.impact, 0) /
    riskMetrics.length;
  const overallRisk =
    overallRiskScore <= 2 ? "Low" : overallRiskScore <= 3.5 ? "Medium" : "High";

  useEffect(() => {
    const timer = setTimeout(() => setAnimationComplete(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={cn("", className)}
    >
      <Card className="bg-gray-900/95 backdrop-blur-md border border-gray-700/50 shadow-2xl overflow-hidden">
        {/* Header with advanced styling */}
        <motion.div
          className="flex items-center justify-between p-4 border-b border-gray-700/50 bg-gradient-to-r from-gray-800/50 to-gray-900/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center space-x-3">
            <motion.div
              className="p-2 bg-yellow-500/20 rounded-lg"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              <AlertTriangle className="h-5 w-5 text-yellow-400" />
            </motion.div>
            <div>
              <h3 className="text-lg font-bold text-white">Risk Assessment</h3>
              <p className="text-xs text-gray-400">
                Real-time analysis for {symbol}
              </p>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Badge
              className={cn(
                "px-3 py-1 text-sm font-bold rounded-full",
                overallRisk === "Low"
                  ? "bg-green-500/20 text-green-400 border border-green-500/40"
                  : overallRisk === "Medium"
                    ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/40"
                    : "bg-red-500/20 text-red-400 border border-red-500/40",
              )}
            >
              Overall: {overallRisk}
            </Badge>
          </motion.div>
        </motion.div>

        <div className="p-6 space-y-6">
          {/* Risk Metrics Grid with enhanced animations */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {riskMetrics.map((metric, index) => {
              const Icon = getRiskIcon(metric.id);
              const TrendIcon = getTrendIcon(metric.trend || "stable");
              return (
                <motion.div
                  key={metric.id}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.2 + index * 0.1,
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Icon className="h-4 w-4 text-gray-300" />
                      <span className="text-white font-medium text-sm">
                        {metric.label}
                      </span>
                    </div>
                    {metric.trend && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className={cn(
                          "flex items-center",
                          getTrendColor(metric.trend),
                        )}
                      >
                        <TrendIcon className="h-3 w-3" />
                      </motion.div>
                    )}
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.1, type: "spring" }}
                  >
                    <Badge
                      className={cn(
                        "px-3 py-1 text-sm font-bold w-full justify-center rounded-lg",
                        getRiskColor(metric.value),
                      )}
                    >
                      {metric.value}
                    </Badge>
                  </motion.div>
                  {metric.changeFromLastWeek !== undefined && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="mt-2 text-xs text-gray-400"
                    >
                      {metric.changeFromLastWeek > 0 ? "+" : ""}
                      {metric.changeFromLastWeek.toFixed(1)}% vs last week
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Enhanced Overall Risk Score */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="bg-gray-800/50 rounded-xl p-5 border border-gray-700/50"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-white font-semibold text-lg">
                  Overall Risk Score
                </span>
                <p className="text-gray-400 text-sm">
                  Composite risk assessment
                </p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-white">
                  {overallRiskScore.toFixed(1)}
                </span>
                <span className="text-gray-400 text-lg">/5.0</span>
              </div>
            </div>

            {/* Enhanced progress bar with gradient */}
            <div className="relative w-full bg-gray-700/50 rounded-full h-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(overallRiskScore / 5) * 100}%` }}
                transition={{
                  duration: 1.5,
                  delay: 0.7,
                  ease: "easeInOut",
                }}
                className={cn(
                  "h-3 rounded-full relative",
                  overallRisk === "Low"
                    ? "bg-gradient-to-r from-green-600 to-green-400"
                    : overallRisk === "Medium"
                      ? "bg-gradient-to-r from-yellow-600 to-yellow-400"
                      : "bg-gradient-to-r from-red-600 to-red-400",
                )}
              >
                <motion.div
                  className="absolute inset-0 bg-white/20 rounded-full"
                  animate={{
                    opacity: animationComplete ? [0.3, 0.6, 0.3] : 0.3,
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Action Buttons with enhanced styling */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                onClick={onSetPriceAlert}
                className="w-full bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/40 hover:border-blue-400/60 font-medium py-3 rounded-xl transition-all duration-300 group"
                variant="outline"
              >
                <Zap className="h-4 w-4 mr-2 group-hover:animate-pulse" />
                Set Price Alert
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                onClick={onAddToWatchlist}
                variant="outline"
                className="w-full border-green-500/40 text-green-400 hover:bg-green-600/20 hover:border-green-400/60 font-medium py-3 rounded-xl transition-all duration-300 group"
              >
                <Calendar className="h-4 w-4 mr-2 group-hover:animate-bounce" />
                Add to Watchlist
              </Button>
            </motion.div>
          </div>

          {/* Enhanced Disclaimer with expand/collapse */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="relative"
          >
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/5 to-transparent" />
              <div className="relative">
                <div className="flex items-start space-x-3">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3,
                    }}
                  >
                    <AlertTriangle className="h-4 w-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                  </motion.div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-yellow-400 font-semibold text-sm">
                        Disclaimer:
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-yellow-400 hover:bg-yellow-500/20 p-1 h-auto"
                      >
                        {isExpanded ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        )}
                      </Button>
                    </div>
                    <p className="text-yellow-400/90 text-sm leading-relaxed">
                      Educational purposes only. Conduct own research before
                      investing.
                    </p>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-3 pt-3 border-t border-yellow-500/20"
                        >
                          <p className="text-yellow-400/80 text-xs leading-relaxed">
                            Risk assessments are based on historical data and
                            market analysis. Past performance does not guarantee
                            future results. Always consult with financial
                            advisors and perform due diligence before making
                            investment decisions.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Card>
    </motion.div>
  );
};

export default RiskAssessment;
