import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import StockTicker from "@/components/StockTicker";
import MobileAppDownload from "@/components/MobileAppDownload";
import FeatureShowcase from "@/components/FeatureShowcase";
import GlobalAnimatedBackground from "@/components/GlobalAnimatedBackground";
import BackgroundVideoOverlay from "@/components/BackgroundVideoOverlay";
import CommunityLinks from "@/components/CommunityLinks";
import DemoContactModal from "@/components/DemoContactModal";
import DashboardFooter from "@/components/DashboardFooter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Brain,
  Clock,
  Shield,
  Users,
  ArrowRight,
  Star,
  CheckCircle,
  Zap,
  TrendingUp,
  BarChart3,
  DollarSign,
  Phone,
  Mail,
} from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const { theme } = useTheme();
  const [showContactModal, setShowContactModal] = useState(false);

  const benefits = [
    {
      icon: Brain,
      title: "AI-Powered Intelligence",
      description:
        "Our advanced machine learning algorithms analyze thousands of data points to deliver highly accurate stock predictions.",
      features: [
        "LSTM Neural Networks",
        "Pattern Recognition",
        "Market Sentiment Analysis",
      ],
    },
    {
      icon: Clock,
      title: "Real-Time Insights",
      description:
        "Get instant market updates and predictions as they happen, ensuring you never miss a trading opportunity.",
      features: [
        "Live Data Feeds",
        "Instant Notifications",
        "Real-time Analytics",
      ],
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Your financial data is protected with bank-level encryption and industry-leading security protocols.",
      features: [
        "256-bit Encryption",
        "SOC 2 Compliance",
        "Zero-Trust Architecture",
      ],
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Portfolio Manager",
      avatar: "SC",
      rating: 5,
      text: "StockVision has transformed how I approach trading. The AI predictions are incredibly accurate and have improved my returns by 40%.",
    },
    {
      name: "Michael Rodriguez",
      role: "Day Trader",
      avatar: "MR",
      rating: 5,
      text: "The real-time analytics and beautiful interface make this the best trading tool I've ever used. It's like having a crystal ball for the market.",
    },
    {
      name: "Emily Johnson",
      role: "Investment Advisor",
      avatar: "EJ",
      rating: 5,
      text: "My clients love the detailed predictions and reports. StockVision helps me provide better investment advice with confidence.",
    },
  ];

  return (
    <div
      className={theme === "light" ? "bg-white" : ""}
      style={theme === "light" ? { backgroundColor: "#ffffff !important" } : {}}
    >
      <GlobalAnimatedBackground variant="home">
        {theme === "dark" && (
          <BackgroundVideoOverlay variant="financial" opacity={0.08} />
        )}
        <Navigation />

        {/* Hero Section */}
        <HeroSection />

        {/* Stock Ticker - Rolling Animation */}
        <StockTicker />

        {/* Feature Showcase */}
        <FeatureShowcase />

        {/* Mobile App Download */}
        <MobileAppDownload />

        {/* Community Links */}
        <CommunityLinks />

        {/* Benefits Section */}
        <section
          className={`py-24 relative overflow-hidden ${theme === "light" ? "bg-white" : ""}`}
        >
          {/* Enhanced Animated background elements - Only in dark mode */}
          {theme === "dark" && (
            <div className="absolute inset-0 opacity-30">
              <motion.div
                className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl bg-cyber-blue/30"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl bg-cyber-purple/20"
                animate={{
                  scale: [1, 0.8, 1],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full blur-3xl bg-cyber-green/10"
                animate={{
                  y: [0, -50, 0],
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          )}

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2
                className={`text-4xl md:text-5xl font-bold mb-6 ${
                  theme === "light"
                    ? "text-gray-900"
                    : "bg-gradient-to-r from-cyber-blue via-white to-cyber-purple bg-clip-text text-transparent"
                }`}
              >
                Why Choose StockVision?
              </h2>
              <p
                className={`text-xl max-w-3xl mx-auto ${
                  theme === "light" ? "text-gray-600" : "text-cyber-blue/80"
                }`}
              >
                Experience the future of stock trading with our cutting-edge AI
                technology and comprehensive market analysis tools.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    whileHover={{
                      scale: 1.02,
                      y: -5,
                      transition: {
                        type: "spring",
                        stiffness: 400,
                        damping: 10,
                      },
                    }}
                  >
                    <Card
                      className={`p-8 h-full relative overflow-hidden group cursor-pointer ${
                        theme === "light"
                          ? "bg-white border-gray-200 hover:border-cyber-blue/30 hover:shadow-xl"
                          : "bg-white/10 backdrop-blur-md border-cyber-blue/20 hover:border-cyber-blue/40 shadow-cyber"
                      }`}
                    >
                      {/* Background gradient effect */}
                      <div
                        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                          theme === "light"
                            ? "bg-gradient-to-br from-cyber-blue/5 to-transparent"
                            : "bg-gradient-to-br from-cyber-blue/10 to-cyber-purple/5"
                        }`}
                      />

                      <div className="relative z-10">
                        <motion.div
                          className={`p-4 rounded-2xl mb-6 inline-block ${
                            theme === "light"
                              ? "bg-cyber-blue/10"
                              : "bg-cyber-blue/20"
                          }`}
                          whileHover={{
                            rotate: 15,
                            scale: 1.1,
                            transition: {
                              type: "spring",
                              stiffness: 300,
                              damping: 10,
                            },
                          }}
                        >
                          <Icon
                            className={`h-8 w-8 ${
                              theme === "light"
                                ? "text-cyber-blue"
                                : "text-cyber-blue"
                            }`}
                          />
                        </motion.div>

                        <h3
                          className={`text-xl font-bold mb-4 ${
                            theme === "light" ? "text-gray-900" : "text-white"
                          }`}
                        >
                          {benefit.title}
                        </h3>

                        <p
                          className={`text-base mb-6 leading-relaxed ${
                            theme === "light"
                              ? "text-gray-600"
                              : "text-white/80"
                          }`}
                        >
                          {benefit.description}
                        </p>

                        <ul className="space-y-2">
                          {benefit.features.map((feature, featureIndex) => (
                            <motion.li
                              key={feature}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{
                                delay: index * 0.2 + featureIndex * 0.1,
                              }}
                              className={`flex items-center space-x-2 text-sm ${
                                theme === "light"
                                  ? "text-gray-700"
                                  : "text-cyber-blue/90"
                              }`}
                            >
                              <CheckCircle
                                className={`h-4 w-4 flex-shrink-0 ${
                                  theme === "light"
                                    ? "text-cyber-green"
                                    : "text-cyber-green"
                                }`}
                              />
                              <span>{feature}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section
          className={`py-24 relative ${theme === "light" ? "bg-gray-50" : ""}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2
                className={`text-4xl md:text-5xl font-bold mb-6 ${
                  theme === "light"
                    ? "text-gray-900"
                    : "bg-gradient-to-r from-cyber-purple via-white to-cyber-blue bg-clip-text text-transparent"
                }`}
              >
                Trusted by Professionals
              </h2>
              <p
                className={`text-xl max-w-3xl mx-auto ${
                  theme === "light" ? "text-gray-600" : "text-cyber-blue/80"
                }`}
              >
                See what industry experts are saying about StockVision
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  whileHover={{
                    scale: 1.02,
                    y: -5,
                    transition: { type: "spring", stiffness: 400, damping: 10 },
                  }}
                >
                  <Card
                    className={`p-6 h-full ${
                      theme === "light"
                        ? "bg-white border-gray-200 hover:border-cyber-purple/30 hover:shadow-xl"
                        : "bg-white/5 backdrop-blur-md border-cyber-purple/20 hover:border-cyber-purple/40 shadow-cyber"
                    }`}
                  >
                    <div className="flex items-center space-x-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 text-cyber-yellow fill-current"
                        />
                      ))}
                    </div>

                    <p
                      className={`text-base mb-6 leading-relaxed ${
                        theme === "light" ? "text-gray-700" : "text-white/90"
                      }`}
                    >
                      "{testimonial.text}"
                    </p>

                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                          theme === "light"
                            ? "bg-cyber-purple/10 text-cyber-purple"
                            : "bg-gradient-to-br from-cyber-purple to-cyber-blue text-white"
                        }`}
                      >
                        {testimonial.avatar}
                      </div>
                      <div>
                        <h4
                          className={`font-semibold ${
                            theme === "light" ? "text-gray-900" : "text-white"
                          }`}
                        >
                          {testimonial.name}
                        </h4>
                        <p
                          className={`text-sm ${
                            theme === "light"
                              ? "text-gray-600"
                              : "text-cyber-blue/80"
                          }`}
                        >
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section
          className={`py-24 relative overflow-hidden ${
            theme === "light" ? "bg-white" : ""
          }`}
        >
          {theme === "dark" && (
            <div className="absolute inset-0 bg-gradient-to-r from-cyber-blue/10 via-cyber-purple/5 to-cyber-blue/10" />
          )}

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h2
                className={`text-4xl md:text-5xl font-bold mb-6 ${
                  theme === "light"
                    ? "text-gray-900"
                    : "bg-gradient-to-r from-cyber-blue via-white to-cyber-purple bg-clip-text text-transparent"
                }`}
              >
                Ready to Transform Your Trading?
              </h2>
              <p
                className={`text-xl mb-8 max-w-2xl mx-auto ${
                  theme === "light" ? "text-gray-600" : "text-cyber-blue/80"
                }`}
              >
                Join thousands of traders who are already using StockVision to
                make smarter investment decisions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/register">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-cyber-blue to-cyber-purple hover:from-cyber-blue-dark hover:to-cyber-purple-dark text-white shadow-cyber px-8 py-4 text-lg"
                    >
                      <Zap className="mr-2 h-5 w-5" />
                      Start Free Trial
                    </Button>
                  </motion.div>
                </Link>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setShowContactModal(true)}
                    className={`px-8 py-4 text-lg ${
                      theme === "light"
                        ? "border-cyber-blue text-cyber-blue hover:bg-cyber-blue hover:text-white"
                        : "border-cyber-blue/30 text-cyber-blue hover:bg-cyber-blue/10"
                    }`}
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Book Demo
                  </Button>
                </motion.div>
              </div>

              <div className="mt-8 flex items-center justify-center space-x-6 text-sm">
                <div
                  className={`flex items-center space-x-2 ${
                    theme === "light" ? "text-gray-600" : "text-cyber-blue/80"
                  }`}
                >
                  <CheckCircle className="h-4 w-4 text-cyber-green" />
                  <span>No credit card required</span>
                </div>
                <div
                  className={`flex items-center space-x-2 ${
                    theme === "light" ? "text-gray-600" : "text-cyber-blue/80"
                  }`}
                >
                  <CheckCircle className="h-4 w-4 text-cyber-green" />
                  <span>14-day free trial</span>
                </div>
                <div
                  className={`flex items-center space-x-2 ${
                    theme === "light" ? "text-gray-600" : "text-cyber-blue/80"
                  }`}
                >
                  <CheckCircle className="h-4 w-4 text-cyber-green" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Floating Action Button */}
        <motion.div
          className="fixed bottom-6 right-6 z-50"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 2, type: "spring", stiffness: 300, damping: 20 }}
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            animate={{
              y: [0, -8, 0],
              boxShadow: [
                "0 4px 20px rgba(59, 130, 246, 0.3)",
                "0 8px 40px rgba(59, 130, 246, 0.4)",
                "0 4px 20px rgba(59, 130, 246, 0.3)",
              ],
            }}
            transition={{
              y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
              boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <Button
              onClick={() => setShowContactModal(true)}
              className="bg-gradient-to-r from-cyber-blue to-cyber-purple hover:from-cyber-blue-dark hover:to-cyber-purple-dark text-white shadow-cyber rounded-full w-16 h-16 p-0"
            >
              <Mail className="h-6 w-6" />
            </Button>
          </motion.div>
        </motion.div>

        {/* Footer */}
        <DashboardFooter className="mt-8" />
      </GlobalAnimatedBackground>

      {/* Demo Contact Modal */}
      <DemoContactModal
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
      />
    </div>
  );
};

export default Index;
