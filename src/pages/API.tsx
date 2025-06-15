import { useEffect } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import GlobalAnimatedBackground from "@/components/GlobalAnimatedBackground";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FileText,
  ArrowRight,
  Users,
  HelpCircle,
  Book,
  Play,
} from "lucide-react";

const API = () => {
  useEffect(() => {
    // Auto redirect to features page after 3 seconds
    const timer = setTimeout(() => {
      window.location.href = "/features";
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <GlobalAnimatedBackground variant="api">
        <Navigation />

        <section className="pt-32 pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyber-blue via-white to-cyber-purple bg-clip-text text-transparent">
                Documentation
              </h1>

              <p className="text-xl text-cyber-blue/80 mb-8">
                Find everything you need to get started with Stock Vision's
                powerful trading platform.
              </p>

              <Card className="p-8 bg-white/10 backdrop-blur-md border border-cyber-blue/20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-6 bg-white/5 border border-cyber-green/20 rounded-xl cursor-pointer"
                    onClick={() => (window.location.href = "/features")}
                  >
                    <Book className="h-8 w-8 text-cyber-green mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">
                      Platform Features
                    </h3>
                    <p className="text-white/70 mb-4">
                      Discover all the powerful features available in Stock
                      Vision's trading platform.
                    </p>
                    <Button
                      size="sm"
                      className="bg-cyber-green hover:bg-cyber-green/80 text-white"
                    >
                      View Features
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-6 bg-white/5 border border-cyber-blue/20 rounded-xl cursor-pointer"
                    onClick={() => (window.location.href = "/support")}
                  >
                    <HelpCircle className="h-8 w-8 text-cyber-blue mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">
                      Help & Support
                    </h3>
                    <p className="text-white/70 mb-4">
                      Get help with using the platform and find answers to
                      common questions.
                    </p>
                    <Button
                      size="sm"
                      className="bg-cyber-blue hover:bg-cyber-blue/80 text-white"
                    >
                      Get Support
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-6 bg-white/5 border border-cyber-purple/20 rounded-xl cursor-pointer"
                    onClick={() => (window.location.href = "/dashboard")}
                  >
                    <Play className="h-8 w-8 text-cyber-purple mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">
                      Try Live Demo
                    </h3>
                    <p className="text-white/70 mb-4">
                      Experience the platform firsthand with our interactive
                      live demo.
                    </p>
                    <Button
                      size="sm"
                      className="bg-cyber-purple hover:bg-cyber-purple/80 text-white"
                    >
                      Launch Demo
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-6 bg-white/5 border border-cyber-yellow/20 rounded-xl cursor-pointer"
                    onClick={() => (window.location.href = "/about")}
                  >
                    <Users className="h-8 w-8 text-cyber-yellow mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">
                      About Us
                    </h3>
                    <p className="text-white/70 mb-4">
                      Learn more about Stock Vision's mission and the team
                      behind the platform.
                    </p>
                    <Button
                      size="sm"
                      className="bg-cyber-yellow hover:bg-cyber-yellow/80 text-black"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </motion.div>
                </div>
              </Card>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-center"
              >
                <p className="text-cyber-blue/60 text-sm">
                  Redirecting to features page in a few seconds...
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </GlobalAnimatedBackground>
    </div>
  );
};

export default API;
