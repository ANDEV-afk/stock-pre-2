import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  X,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Activity,
  BarChart3,
  DollarSign,
  Info,
  Shield,
  Target,
  Zap,
  Calendar,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface RiskMetric {
  id: string;
  label: string;
  value: "Low" | "Medium" | "High";
  description: string;
  impact: number;
  changeFromLastWeek?: number;
  trend?: "up" | "down" | "stable";
  recommendations: string[];
}

interface RiskAssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  symbol?: string;
  onSetPriceAlert?: () => void;
  onAddToWatchlist?: () => void;
}

const RiskAssessmentModal = ({
  isOpen,
  onClose,
  symbol = "TSLA",
  onSetPriceAlert,
  onAddToWatchlist,
}: RiskAssessmentModalProps) => {
  const [activeTab, setActiveTab] = useState("overview");

  const getRiskMetrics = (symbol: string): RiskMetric[] => {
    return [
      {
        id: "volatility",
        label: "Volatility",
        value: "High",
        description:
          "Measures price fluctuation intensity over recent trading periods",
        impact: 5,
        changeFromLastWeek: 5.5,
        trend: "up",
        recommendations: [
          "Consider smaller position sizes due to high volatility",
          "Use stop-loss orders to manage downside risk",
          "Monitor intraday price movements closely",
        ],
      },
      {
        id: "market-risk",
        label: "Market Risk",
        value: "Medium",
        description: "Overall market conditions and systematic risk exposure",
        impact: 3,
        changeFromLastWeek: 0.1,
        trend: "stable",
        recommendations: [
          "Diversify across sectors to reduce market correlation",
          "Keep cash reserves for market opportunities",
          "Monitor Federal Reserve policy changes",
        ],
      },
      {
        id: "liquidity",
        label: "Liquidity",
        value: "High",
        description:
          "Ease of buying/selling without significantly affecting price",
        impact: 2,
        changeFromLastWeek: 0.0,
        trend: "stable",
        recommendations: [
          "Liquidity is sufficient for most trading strategies",
          "Consider order types for large transactions",
          "Monitor volume patterns during earnings",
        ],
      },
      {
        id: "credit-risk",
        label: "Credit Risk",
        value: "Low",
        description: "Company's financial stability and debt obligations",
        impact: 2,
        changeFromLastWeek: -0.3,
        trend: "down",
        recommendations: [
          "Company maintains strong balance sheet",
          "Monitor quarterly earnings for any changes",
          "Review debt-to-equity ratios regularly",
        ],
      },
      {
        id: "operational-risk",
        label: "Operational Risk",
        value: "Medium",
        description: "Business operations and industry-specific risks",
        impact: 3,
        changeFromLastWeek: 1.2,
        trend: "up",
        recommendations: [
          "Monitor supply chain developments",
          "Track regulatory changes in the industry",
          "Watch for management changes or strategy shifts",
        ],
      },
    ];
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
        return "bg-gray-500/20 text-gray-400 border-gray-500/40";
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
      case "credit-risk":
        return Shield;
      case "operational-risk":
        return Target;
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

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-700/50 bg-gradient-to-r from-gray-800/50 to-gray-900/50">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-yellow-500/20 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-yellow-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Risk Assessment
                </h2>
                <p className="text-gray-400 text-sm">
                  Comprehensive analysis for {symbol}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge
                className={cn(
                  "px-3 py-1 text-sm font-bold",
                  overallRisk === "Low"
                    ? "bg-green-500/20 text-green-400 border border-green-500/40"
                    : overallRisk === "Medium"
                      ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/40"
                      : "bg-red-500/20 text-red-400 border border-red-500/40",
                )}
              >
                Overall: {overallRisk}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-gray-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="bg-gray-800/50 border border-gray-700/50 mb-6">
                <TabsTrigger
                  value="overview"
                  className="data-[state=active]:bg-yellow-500/20 data-[state=active]:text-yellow-400"
                >
                  Overview
                </TabsTrigger>
                <TabsTrigger
                  value="details"
                  className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400"
                >
                  Detailed Analysis
                </TabsTrigger>
                <TabsTrigger
                  value="recommendations"
                  className="data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400"
                >
                  Recommendations
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                {/* Overall Risk Score */}
                <Card className="bg-gray-800/50 border border-gray-700/50 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        Overall Risk Score
                      </h3>
                      <p className="text-gray-400">
                        Composite assessment based on multiple factors
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-white">
                        {overallRiskScore.toFixed(1)}
                        <span className="text-gray-400 text-lg">/5.0</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-700/50 rounded-full h-4 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(overallRiskScore / 5) * 100}%` }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                      className={cn(
                        "h-4 rounded-full",
                        overallRisk === "Low"
                          ? "bg-gradient-to-r from-green-600 to-green-400"
                          : overallRisk === "Medium"
                            ? "bg-gradient-to-r from-yellow-600 to-yellow-400"
                            : "bg-gradient-to-r from-red-600 to-red-400",
                      )}
                    />
                  </div>
                </Card>

                {/* Risk Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {riskMetrics.map((metric, index) => {
                    const Icon = getRiskIcon(metric.id);
                    const TrendIcon = getTrendIcon(metric.trend || "stable");
                    return (
                      <motion.div
                        key={metric.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gray-800/40 border border-gray-700/50 rounded-xl p-4 hover:bg-gray-800/60 transition-all duration-200"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <Icon className="h-5 w-5 text-gray-300" />
                            <span className="text-white font-medium">
                              {metric.label}
                            </span>
                          </div>
                          {metric.trend && (
                            <div
                              className={cn(
                                "flex items-center",
                                getTrendColor(metric.trend),
                              )}
                            >
                              <TrendIcon className="h-4 w-4" />
                            </div>
                          )}
                        </div>
                        <Badge
                          className={cn(
                            "w-full justify-center mb-2",
                            getRiskColor(metric.value),
                          )}
                        >
                          {metric.value}
                        </Badge>
                        <p className="text-xs text-gray-400 mb-2">
                          {metric.description}
                        </p>
                        {metric.changeFromLastWeek !== undefined && (
                          <div className="text-xs text-gray-500">
                            {metric.changeFromLastWeek > 0 ? "+" : ""}
                            {metric.changeFromLastWeek.toFixed(1)}% vs last week
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </TabsContent>

              <TabsContent value="details" className="space-y-4">
                {riskMetrics.map((metric) => (
                  <Card
                    key={metric.id}
                    className="bg-gray-800/40 border border-gray-700/50 p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-white font-semibold">
                        {metric.label}
                      </h4>
                      <Badge className={cn(getRiskColor(metric.value))}>
                        {metric.value}
                      </Badge>
                    </div>
                    <p className="text-gray-300 text-sm mb-3">
                      {metric.description}
                    </p>
                    <div className="flex items-center space-x-4 text-xs text-gray-400">
                      <span>Impact Score: {metric.impact}/5</span>
                      {metric.changeFromLastWeek !== undefined && (
                        <span>
                          Weekly Change:{" "}
                          {metric.changeFromLastWeek > 0 ? "+" : ""}
                          {metric.changeFromLastWeek.toFixed(1)}%
                        </span>
                      )}
                    </div>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="recommendations" className="space-y-4">
                {riskMetrics.map((metric) => (
                  <Card
                    key={metric.id}
                    className="bg-gray-800/40 border border-gray-700/50 p-4"
                  >
                    <h4 className="text-white font-semibold mb-3 flex items-center space-x-2">
                      <span>{metric.label} Recommendations</span>
                      <Badge
                        className={cn("text-xs", getRiskColor(metric.value))}
                      >
                        {metric.value}
                      </Badge>
                    </h4>
                    <ul className="space-y-2">
                      {metric.recommendations.map((rec, index) => (
                        <li
                          key={index}
                          className="flex items-start space-x-2 text-sm text-gray-300"
                        >
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>

            {/* Action Buttons */}
            <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-700/50">
              <div className="text-xs text-gray-500">
                Last updated: {new Date().toLocaleString()}
              </div>
              <div className="flex space-x-3">
                <Button
                  onClick={onSetPriceAlert}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Zap className="h-4 w-4 mr-2" />
                  Set Price Alert
                </Button>
                <Button
                  onClick={onAddToWatchlist}
                  variant="outline"
                  className="border-green-500/40 text-green-400 hover:bg-green-600/20"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Add to Watchlist
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default RiskAssessmentModal;
