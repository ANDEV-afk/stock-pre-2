import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  X,
  AlertTriangle,
  Bell,
  TrendingUp,
  TrendingDown,
  Edit3,
  Trash2,
  Plus,
  Activity,
  DollarSign,
  Percent,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Alert {
  id: string;
  type: "price" | "volume" | "change";
  symbol: string;
  condition: "above" | "below" | "crosses";
  value: number;
  status: "active" | "ready" | "triggered";
  createdAt: Date;
  triggeredAt?: Date;
}

interface ActiveAlertsModalProps {
  isOpen: boolean;
  onClose: () => void;
  symbol?: string;
}

const ActiveAlertsModal = ({
  isOpen,
  onClose,
  symbol = "TSLA",
}: ActiveAlertsModalProps) => {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "1",
      type: "price",
      symbol: "TSLA",
      condition: "above",
      value: 250,
      status: "active",
      createdAt: new Date("2024-01-15"),
    },
    {
      id: "2",
      type: "price",
      symbol: "AAPL",
      condition: "below",
      value: 180,
      status: "ready",
      createdAt: new Date("2024-01-14"),
    },
    {
      id: "3",
      type: "volume",
      symbol: "NVDA",
      condition: "above",
      value: 50000000,
      status: "triggered",
      createdAt: new Date("2024-01-13"),
      triggeredAt: new Date(),
    },
    {
      id: "4",
      type: "change",
      symbol: "MSFT",
      condition: "above",
      value: 5,
      status: "active",
      createdAt: new Date("2024-01-12"),
    },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newAlert, setNewAlert] = useState({
    type: "price" as const,
    symbol: symbol,
    condition: "above" as const,
    value: "",
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-red-500/20 text-red-400 border-red-500/40";
      case "ready":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/40";
      case "triggered":
        return "bg-green-500/20 text-green-400 border-green-500/40";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/40";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "price":
        return DollarSign;
      case "volume":
        return Activity;
      case "change":
        return Percent;
      default:
        return Bell;
    }
  };

  const handleAddAlert = () => {
    if (!newAlert.value || !newAlert.symbol) return;

    const alert: Alert = {
      id: Date.now().toString(),
      type: newAlert.type,
      symbol: newAlert.symbol.toUpperCase(),
      condition: newAlert.condition,
      value: parseFloat(newAlert.value),
      status: "active",
      createdAt: new Date(),
    };

    setAlerts([...alerts, alert]);
    setNewAlert({
      type: "price",
      symbol: symbol,
      condition: "above",
      value: "",
    });
    setShowAddForm(false);
  };

  const handleDeleteAlert = (id: string) => {
    setAlerts(alerts.filter((alert) => alert.id !== id));
  };

  const activeCount = alerts.filter((a) => a.status === "active").length;
  const readyCount = alerts.filter((a) => a.status === "ready").length;
  const triggeredCount = alerts.filter((a) => a.status === "triggered").length;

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
          className="bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-500/20 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-red-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Active Alerts</h2>
                <p className="text-gray-400 text-sm">
                  Manage your price and volume alerts
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Badge className={cn("px-2 py-1", getStatusColor("active"))}>
                  {activeCount} Active
                </Badge>
                <Badge className={cn("px-2 py-1", getStatusColor("ready"))}>
                  {readyCount} Ready
                </Badge>
                <Badge className={cn("px-2 py-1", getStatusColor("triggered"))}>
                  {triggeredCount} Triggered
                </Badge>
              </div>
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
          <div className="p-6 max-h-[70vh] overflow-y-auto">
            {/* Add Alert Button */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-white">
                Your Alerts ({alerts.length})
              </h3>
              <Button
                onClick={() => setShowAddForm(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Alert
              </Button>
            </div>

            {/* Add Alert Form */}
            <AnimatePresence>
              {showAddForm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6 p-4 bg-gray-800/50 border border-gray-700/50 rounded-xl"
                >
                  <h4 className="text-white font-semibold mb-4">
                    Create New Alert
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <Label className="text-gray-300 text-sm">Type</Label>
                      <select
                        value={newAlert.type}
                        onChange={(e) =>
                          setNewAlert({
                            ...newAlert,
                            type: e.target.value as any,
                          })
                        }
                        className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white"
                      >
                        <option value="price">Price</option>
                        <option value="volume">Volume</option>
                        <option value="change">% Change</option>
                      </select>
                    </div>
                    <div>
                      <Label className="text-gray-300 text-sm">Symbol</Label>
                      <Input
                        value={newAlert.symbol}
                        onChange={(e) =>
                          setNewAlert({
                            ...newAlert,
                            symbol: e.target.value.toUpperCase(),
                          })
                        }
                        placeholder="TSLA"
                        className="bg-gray-700/50 border-gray-600/50 text-white"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-300 text-sm">Condition</Label>
                      <select
                        value={newAlert.condition}
                        onChange={(e) =>
                          setNewAlert({
                            ...newAlert,
                            condition: e.target.value as any,
                          })
                        }
                        className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white"
                      >
                        <option value="above">Above</option>
                        <option value="below">Below</option>
                        <option value="crosses">Crosses</option>
                      </select>
                    </div>
                    <div>
                      <Label className="text-gray-300 text-sm">Value</Label>
                      <Input
                        type="number"
                        value={newAlert.value}
                        onChange={(e) =>
                          setNewAlert({ ...newAlert, value: e.target.value })
                        }
                        placeholder="250.00"
                        className="bg-gray-700/50 border-gray-600/50 text-white"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end space-x-2 mt-4">
                    <Button
                      variant="ghost"
                      onClick={() => setShowAddForm(false)}
                      className="text-gray-400"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleAddAlert}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      Create Alert
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Alerts List */}
            <div className="space-y-3">
              {alerts.map((alert, index) => {
                const TypeIcon = getTypeIcon(alert.type);
                return (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-800/40 border border-gray-700/50 rounded-xl p-4 hover:bg-gray-800/60 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-blue-500/20 rounded-lg">
                          <TypeIcon className="h-5 w-5 text-blue-400" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="text-white font-medium">
                              {alert.symbol}
                            </span>
                            <Badge
                              className={cn(
                                "px-2 py-1 text-xs",
                                getStatusColor(alert.status),
                              )}
                            >
                              {alert.status}
                            </Badge>
                          </div>
                          <p className="text-gray-400 text-sm">
                            {alert.type === "price" && "Price"}
                            {alert.type === "volume" && "Volume"}
                            {alert.type === "change" && "Change"}{" "}
                            {alert.condition} {alert.type === "price" && "$"}
                            {alert.value.toLocaleString()}
                            {alert.type === "change" && "%"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="text-right text-xs text-gray-500">
                          <div>
                            Created {alert.createdAt.toLocaleDateString()}
                          </div>
                          {alert.triggeredAt && (
                            <div>
                              Triggered {alert.triggeredAt.toLocaleTimeString()}
                            </div>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteAlert(alert.id)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {alerts.length === 0 && (
              <div className="text-center py-8 text-gray-400">
                <Bell className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No alerts set up yet</p>
                <p className="text-sm">
                  Create your first alert to get started
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ActiveAlertsModal;
