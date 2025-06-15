import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  BarChart3,
  Volume2,
  Maximize2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ChartData {
  time: number;
  price: number;
  volume?: number;
  high?: number;
  low?: number;
  open?: number;
  close?: number;
}

interface EnhancedStockChartProps {
  symbol: string;
  data: ChartData[];
  currentPrice: number;
  change: number;
  changePercent: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  isLoading?: boolean;
  className?: string;
  onTimeframeChange?: (timeframe: string) => void;
}

const EnhancedStockChart = ({
  symbol,
  data,
  currentPrice,
  change,
  changePercent,
  high24h,
  low24h,
  volume24h,
  isLoading = false,
  className,
  onTimeframeChange,
}: EnhancedStockChartProps) => {
  const [timeframe, setTimeframe] = useState("1Y");
  const [showVolume, setShowVolume] = useState(false);

  const handleTimeframeChange = (newTimeframe: string) => {
    setTimeframe(newTimeframe);
    if (onTimeframeChange) {
      onTimeframeChange(newTimeframe);
    }
  };

  const isPositive = change >= 0;

  // Time frame options
  const timeframes = [
    { label: "1D", value: "1D" },
    { label: "1W", value: "1W" },
    { label: "1M", value: "1M" },
    { label: "3M", value: "3M" },
    { label: "6M", value: "6M" },
    { label: "1Y", value: "1Y", active: true },
  ];

  // Calculate support and resistance levels
  const prices = data.map((d) => d.price);
  const maxPrice = Math.max(...prices);
  const minPrice = Math.min(...prices);
  const resistance = maxPrice * 0.98;
  const support = minPrice * 1.02;

  // Format chart data for recharts
  const chartData = data.map((item, index) => ({
    time: new Date(item.time * 1000).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    price: item.price,
    volume: item.volume || 0,
  }));

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-gray-800/95 backdrop-blur-md border border-gray-600/50 rounded-lg p-3 shadow-xl">
          <p className="text-xs text-gray-400 mb-1">{label}</p>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-semibold text-white">
              ${data.price?.toFixed(2)}
            </span>
          </div>
          {data.volume && (
            <p className="text-xs text-gray-400 mt-1">
              Volume: {(data.volume / 1000000).toFixed(1)}M
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  if (isLoading) {
    return (
      <Card className={cn("bg-gray-800/30 border-gray-700/50", className)}>
        <div className="p-6 animate-pulse">
          <div className="h-8 bg-gray-700/50 rounded mb-4"></div>
          <div className="h-64 bg-gray-700/50 rounded"></div>
        </div>
      </Card>
    );
  }

  return (
    <Card
      className={cn(
        "bg-gray-800/30 border-gray-700/50 overflow-hidden",
        className,
      )}
    >
      <div className="p-6">
        {/* Header with symbol and price */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h2 className="text-2xl font-bold text-white">{symbol}</h2>
              <div
                className={cn(
                  "flex items-center space-x-1 px-2 py-1 rounded-lg text-sm font-medium",
                  isPositive
                    ? "bg-green-500/20 text-green-400"
                    : "bg-red-500/20 text-red-400",
                )}
              >
                {isPositive ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                <span>
                  {isPositive ? "+" : ""}
                  {changePercent.toFixed(2)}%
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-white">
                ${currentPrice.toFixed(2)}
              </span>
              <span
                className={cn(
                  "text-lg font-medium",
                  isPositive ? "text-green-400" : "text-red-400",
                )}
              >
                {isPositive ? "+" : ""}${change.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Chart controls */}
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowVolume(!showVolume)}
              className="text-gray-400 hover:text-white"
            >
              <Volume2 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white"
            >
              <BarChart3 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white"
            >
              <Activity className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white"
            >
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Chart */}
        <div className="relative">
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <defs>
                <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor={isPositive ? "#10b981" : "#ef4444"}
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor={isPositive ? "#10b981" : "#ef4444"}
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#374151"
                strokeOpacity={0.3}
              />

              <XAxis
                dataKey="time"
                stroke="#9ca3af"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                stroke="#9ca3af"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                domain={["dataMin - 5", "dataMax + 5"]}
                tickFormatter={(value) => `$${value.toFixed(0)}`}
              />

              <Tooltip content={<CustomTooltip />} />

              {/* Support line */}
              <ReferenceLine
                y={support}
                stroke="#10b981"
                strokeDasharray="5 5"
                strokeOpacity={0.6}
                label={{ value: "Support", position: "right" }}
              />

              {/* Resistance line */}
              <ReferenceLine
                y={resistance}
                stroke="#ef4444"
                strokeDasharray="5 5"
                strokeOpacity={0.6}
                label={{ value: "Resistance", position: "right" }}
              />

              <Area
                type="monotone"
                dataKey="price"
                stroke={isPositive ? "#10b981" : "#ef4444"}
                strokeWidth={2}
                fill="url(#priceGradient)"
                dot={false}
                activeDot={{
                  r: 4,
                  fill: isPositive ? "#10b981" : "#ef4444",
                  stroke: "#fff",
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Time frame selector */}
        <div className="flex items-center justify-center mt-6">
          <div className="flex items-center space-x-1 bg-gray-700/30 rounded-lg p-1">
            {timeframes.map((tf) => (
              <motion.button
                key={tf.value}
                onClick={() => handleTimeframeChange(tf.value)}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-all duration-200",
                  timeframe === tf.value
                    ? "bg-blue-500 text-white shadow-lg"
                    : "text-gray-400 hover:text-white hover:bg-gray-600/50",
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tf.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Bottom stats */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-700/50">
          {/* Legend */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-1 bg-green-400 rounded"></div>
              <span className="text-sm text-gray-400">Current Price</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-1 bg-red-400 rounded border-dashed border border-red-400"></div>
              <span className="text-sm text-gray-400">Resistance</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-1 bg-green-400 rounded border-dashed border border-green-400"></div>
              <span className="text-sm text-gray-400">Support</span>
            </div>
          </div>

          {/* Quick stats */}
          <div className="flex items-center space-x-6 text-sm">
            <div className="text-center">
              <div className="text-gray-400">24h High</div>
              <div className="text-green-400 font-semibold">
                {high24h === Infinity || high24h === 0
                  ? "N/A"
                  : `$${high24h.toFixed(2)}`}
              </div>
            </div>
            <div className="text-center">
              <div className="text-gray-400">24h Low</div>
              <div className="text-red-400 font-semibold">
                {low24h === -Infinity || low24h === 0
                  ? "N/A"
                  : `$${low24h.toFixed(2)}`}
              </div>
            </div>
            <div className="text-center">
              <div className="text-gray-400">Avg Volume</div>
              <div className="text-blue-400 font-semibold">
                {volume24h === 0
                  ? "N/A"
                  : volume24h > 1000000
                    ? `${(volume24h / 1000000).toFixed(1)}M`
                    : volume24h > 1000
                      ? `${(volume24h / 1000).toFixed(1)}K`
                      : volume24h.toString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default EnhancedStockChart;
