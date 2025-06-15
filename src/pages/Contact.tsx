import { useState } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import GlobalAnimatedBackground from "@/components/GlobalAnimatedBackground";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle,
  Headphones,
  Video,
  Calendar,
  Users,
  Globe,
  Shield,
  ArrowRight,
  Star,
  Heart,
} from "lucide-react";
import { cn } from "@/lib/utils";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: "",
    contactType: "general",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Support",
      description: "Get help via email",
      contact: "support@stockvision.com",
      responseTime: "Within 2 hours",
      color: "cyber-blue",
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Speak with our team",
      contact: "+1 (555) 123-4567",
      responseTime: "Mon-Fri 9AM-6PM PST",
      color: "cyber-green",
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Instant messaging support",
      contact: "Available 24/7",
      responseTime: "Immediate response",
      color: "cyber-purple",
    },
    {
      icon: Video,
      title: "Video Call",
      description: "Schedule a video meeting",
      contact: "Book a meeting",
      responseTime: "Same day available",
      color: "cyber-yellow",
    },
  ];

  const offices = [
    {
      city: "San Francisco",
      address: "123 Market Street, Suite 500",
      zipcode: "San Francisco, CA 94105",
      phone: "+1 (415) 555-0123",
      timezone: "PST",
    },
    {
      city: "New York",
      address: "456 Wall Street, Floor 12",
      zipcode: "New York, NY 10005",
      phone: "+1 (212) 555-0456",
      timezone: "EST",
    },
    {
      city: "London",
      address: "789 Canary Wharf, Level 8",
      zipcode: "London E14 5AB, UK",
      phone: "+44 20 7555 0789",
      timezone: "GMT",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create email content
    const emailContent = `
New Contact Form Submission from Stock Vision Website

CONTACT INFORMATION:
Name: ${formData.name}
Email: ${formData.email}
Company: ${formData.company || "Not specified"}
Phone: ${formData.phone || "Not provided"}

INQUIRY TYPE: ${formData.contactType.toUpperCase()}

SUBJECT: ${formData.subject}

MESSAGE:
${formData.message}

---
Submitted on: ${new Date().toLocaleString()}
Source: Stock Vision Contact Page
`;

    const subject = `Contact Form: ${formData.subject} - ${formData.name}`;
    const mailtoUrl = `mailto:support@stockvision.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailContent)}`;

    window.open(mailtoUrl, "_blank");
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        subject: "",
        message: "",
        contactType: "general",
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <GlobalAnimatedBackground variant="contact">
        <Navigation />

        {/* Hero Section */}
        <section className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <Badge className="mb-6 bg-cyber-blue/20 text-cyber-blue border-cyber-blue/30">
                We're Here to Help
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyber-blue via-white to-cyber-purple bg-clip-text text-transparent">
                Get in Touch
              </h1>
              <p className="text-xl text-cyber-blue/80 mb-8 max-w-3xl mx-auto">
                Have questions about Stock Vision? Need help with your account?
                Want to discuss enterprise solutions? We're here to help!
              </p>
            </motion.div>

            {/* Contact Methods */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {contactMethods.map((method, index) => (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <Card
                    className={`p-6 bg-white/10 backdrop-blur-md border border-${method.color}/20 hover:border-${method.color}/40 transition-all duration-300 text-center group cursor-pointer`}
                  >
                    <div
                      className={`p-3 bg-${method.color}/20 rounded-xl w-fit mx-auto mb-4 group-hover:bg-${method.color}/30 transition-colors`}
                    >
                      <method.icon className={`h-6 w-6 text-${method.color}`} />
                    </div>
                    <h3 className="text-white font-semibold mb-2">
                      {method.title}
                    </h3>
                    <p className="text-white/60 text-sm mb-3">
                      {method.description}
                    </p>
                    <p
                      className={`text-${method.color} font-medium text-sm mb-2`}
                    >
                      {method.contact}
                    </p>
                    <p className="text-white/50 text-xs">
                      {method.responseTime}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="p-8 bg-white/10 backdrop-blur-md border border-cyber-blue/20">
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Send us a Message
                  </h2>

                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8"
                    >
                      <CheckCircle className="h-16 w-16 text-cyber-green mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-white mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-white/70">
                        We'll get back to you within 2 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-white mb-2 block">
                            Name *
                          </Label>
                          <Input
                            required
                            placeholder="Your full name"
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="bg-white/10 border-cyber-blue/30 text-white placeholder-white/50"
                          />
                        </div>
                        <div>
                          <Label className="text-white mb-2 block">
                            Email *
                          </Label>
                          <Input
                            required
                            type="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              })
                            }
                            className="bg-white/10 border-cyber-blue/30 text-white placeholder-white/50"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-white mb-2 block">
                            Company
                          </Label>
                          <Input
                            placeholder="Your company"
                            value={formData.company}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                company: e.target.value,
                              })
                            }
                            className="bg-white/10 border-cyber-blue/30 text-white placeholder-white/50"
                          />
                        </div>
                        <div>
                          <Label className="text-white mb-2 block">Phone</Label>
                          <Input
                            placeholder="+1 (555) 123-4567"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                phone: e.target.value,
                              })
                            }
                            className="bg-white/10 border-cyber-blue/30 text-white placeholder-white/50"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="text-white mb-2 block">
                          Inquiry Type
                        </Label>
                        <select
                          value={formData.contactType}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              contactType: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 bg-white/10 border border-cyber-blue/30 rounded-md text-white"
                        >
                          <option value="general">General Inquiry</option>
                          <option value="support">Technical Support</option>
                          <option value="sales">Sales & Pricing</option>
                          <option value="partnership">Partnership</option>
                          <option value="careers">Careers</option>
                          <option value="privacy">Privacy & Data</option>
                          <option value="media">Media & Press</option>
                        </select>
                      </div>

                      <div>
                        <Label className="text-white mb-2 block">
                          Subject *
                        </Label>
                        <Input
                          required
                          placeholder="Brief subject of your inquiry"
                          value={formData.subject}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              subject: e.target.value,
                            })
                          }
                          className="bg-white/10 border-cyber-blue/30 text-white placeholder-white/50"
                        />
                      </div>

                      <div>
                        <Label className="text-white mb-2 block">
                          Message *
                        </Label>
                        <Textarea
                          required
                          placeholder="Tell us more about your inquiry..."
                          value={formData.message}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              message: e.target.value,
                            })
                          }
                          className="bg-white/10 border-cyber-blue/30 text-white placeholder-white/50 min-h-[120px]"
                          rows={6}
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-gradient-to-r from-cyber-blue to-cyber-purple hover:from-cyber-blue-dark hover:to-cyber-purple-dark text-white"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </Button>
                    </form>
                  )}
                </Card>
              </motion.div>

              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-8"
              >
                {/* Quick Links */}
                <Card className="p-6 bg-white/10 backdrop-blur-md border border-cyber-green/20">
                  <h3 className="text-xl font-bold text-white mb-4">
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <Button
                      onClick={() => (window.location.href = "/dashboard")}
                      className="w-full justify-start bg-cyber-green/20 hover:bg-cyber-green/30 text-cyber-green border border-cyber-green/30"
                    >
                      <Video className="h-4 w-4 mr-3" />
                      Try Live Demo
                    </Button>
                    <Button
                      onClick={() => (window.location.href = "/careers")}
                      className="w-full justify-start bg-cyber-purple/20 hover:bg-cyber-purple/30 text-cyber-purple border border-cyber-purple/30"
                    >
                      <Users className="h-4 w-4 mr-3" />
                      View Careers
                    </Button>
                    <Button
                      onClick={() => (window.location.href = "/support")}
                      className="w-full justify-start bg-cyber-blue/20 hover:bg-cyber-blue/30 text-cyber-blue border border-cyber-blue/30"
                    >
                      <Headphones className="h-4 w-4 mr-3" />
                      Help Center
                    </Button>
                  </div>
                </Card>

                {/* Office Locations */}
                <Card className="p-6 bg-white/10 backdrop-blur-md border border-cyber-purple/20">
                  <h3 className="text-xl font-bold text-white mb-4">
                    Our Offices
                  </h3>
                  <div className="space-y-4">
                    {offices.map((office, index) => (
                      <div
                        key={office.city}
                        className="border-b border-white/10 pb-4 last:border-b-0 last:pb-0"
                      >
                        <h4 className="font-semibold text-white mb-2 flex items-center">
                          <MapPin className="h-4 w-4 mr-2 text-cyber-purple" />
                          {office.city}
                        </h4>
                        <p className="text-white/70 text-sm mb-1">
                          {office.address}
                        </p>
                        <p className="text-white/70 text-sm mb-2">
                          {office.zipcode}
                        </p>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-cyber-blue">
                            {office.phone}
                          </span>
                          <Badge className="bg-cyber-purple/20 text-cyber-purple border-cyber-purple/30">
                            {office.timezone}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Business Hours */}
                <Card className="p-6 bg-white/10 backdrop-blur-md border border-cyber-yellow/20">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-cyber-yellow" />
                    Business Hours
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/70">Monday - Friday</span>
                      <span className="text-cyber-yellow">
                        9:00 AM - 6:00 PM PST
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Saturday</span>
                      <span className="text-cyber-yellow">
                        10:00 AM - 4:00 PM PST
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Sunday</span>
                      <span className="text-white/50">Closed</span>
                    </div>
                    <div className="pt-2 border-t border-white/10">
                      <p className="text-cyber-green text-xs">
                        📞 Emergency support available 24/7 for enterprise
                        customers
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-center"
            >
              <Card className="bg-gradient-to-r from-cyber-blue/20 to-cyber-purple/20 border-cyber-blue/30 p-8">
                <Heart className="h-12 w-12 text-cyber-red mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-4">
                  Ready to Get Started?
                </h3>
                <p className="text-white/70 mb-6 max-w-2xl mx-auto">
                  Join thousands of traders who trust Stock Vision for their
                  investment decisions.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    onClick={() => (window.location.href = "/register")}
                    className="bg-cyber-green hover:bg-cyber-green/80 text-white"
                  >
                    <Star className="h-4 w-4 mr-2" />
                    Start Free Trial
                  </Button>
                  <Button
                    onClick={() => (window.location.href = "/dashboard")}
                    variant="outline"
                    className="border-cyber-blue/30 text-cyber-blue hover:bg-cyber-blue/10"
                  >
                    Try Live Demo
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>
      </GlobalAnimatedBackground>
    </div>
  );
};

export default Contact;
