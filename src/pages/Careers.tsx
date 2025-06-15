import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "@/components/Navigation";
import GlobalAnimatedBackground from "@/components/GlobalAnimatedBackground";
import { useTheme } from "@/contexts/ThemeContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Clock,
  Users,
  TrendingUp,
  Code,
  Briefcase,
  Heart,
  Rocket,
  Target,
  Star,
  ArrowRight,
  Mail,
  DollarSign,
  Globe,
  Zap,
  Award,
  Coffee,
  Wifi,
  Car,
  Shield,
  GraduationCap,
  X,
  Upload,
  FileText,
  User,
  Phone,
  Send,
  Building,
  Cpu,
  Palette,
  BarChart3,
  Megaphone,
  ShoppingCart,
  Database,
  LineChart,
  Headphones,
  CheckCircle,
} from "lucide-react";

interface Position {
  id: string;
  title: string;
  department: string;
  category:
    | "Engineering"
    | "Product"
    | "Design"
    | "Marketing"
    | "Sales"
    | "Operations"
    | "Finance"
    | "Support";
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  location: string;
  experience: string;
  skills: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  salary: string;
  urgent?: boolean;
}

interface ResumeFormData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  currentRole: string;
  experience: string;
  linkedIn: string;
  portfolio: string;
  coverLetter: string;
  interestedRoles: string[];
  availableFrom: string;
  salaryExpectation: string;
  resume: File | null;
}

const Careers = () => {
  const { theme } = useTheme();
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<Position | null>(
    null,
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [applicationData, setApplicationData] = useState({
    fullName: "",
    email: "",
    phone: "",
    portfolio: "",
    coverLetter: "",
    resume: null as File | null,
  });

  const [resumeFormData, setResumeFormData] = useState<ResumeFormData>({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    currentRole: "",
    experience: "",
    linkedIn: "",
    portfolio: "",
    coverLetter: "",
    interestedRoles: [],
    availableFrom: "",
    salaryExpectation: "",
    resume: null,
  });

  const positions: Position[] = [
    // Engineering Positions
    {
      id: "1",
      title: "Senior AI/ML Engineer",
      department: "Engineering",
      category: "Engineering",
      type: "Full-time",
      location: "San Francisco, CA / Remote",
      experience: "5+ years",
      skills: ["Python", "TensorFlow", "PyTorch", "AWS", "Docker"],
      description:
        "Build and deploy machine learning models for stock prediction.",
      responsibilities: [
        "Develop and optimize ML algorithms for financial predictions",
        "Build scalable ML pipelines and infrastructure",
        "Collaborate with data science team on model improvements",
        "Deploy models to production environments",
      ],
      requirements: [
        "5+ years of ML engineering experience",
        "Strong Python and ML framework knowledge",
        "Experience with cloud platforms (AWS/GCP)",
        "Financial markets knowledge preferred",
      ],
      salary: "$150,000 - $220,000",
      urgent: true,
    },
    {
      id: "2",
      title: "Full Stack Developer",
      department: "Engineering",
      category: "Engineering",
      type: "Full-time",
      location: "Remote",
      experience: "3+ years",
      skills: ["React", "Node.js", "TypeScript", "PostgreSQL", "Redis"],
      description: "Build user-facing features for our trading platform.",
      responsibilities: [
        "Develop responsive web applications using React",
        "Build robust backend APIs with Node.js",
        "Optimize application performance and user experience",
        "Work closely with design team on UI/UX implementation",
      ],
      requirements: [
        "3+ years of full-stack development experience",
        "Proficiency in React, Node.js, and TypeScript",
        "Experience with databases and API design",
        "Strong problem-solving skills",
      ],
      salary: "$120,000 - $180,000",
    },
    {
      id: "3",
      title: "Frontend Developer",
      department: "Engineering",
      category: "Engineering",
      type: "Full-time",
      location: "New York, NY / Remote",
      experience: "2+ years",
      skills: ["React", "TypeScript", "TailwindCSS", "Framer Motion"],
      description: "Create beautiful and intuitive user interfaces.",
      responsibilities: [
        "Implement pixel-perfect designs in React",
        "Optimize frontend performance and loading times",
        "Ensure cross-browser compatibility",
        "Implement responsive design patterns",
      ],
      requirements: [
        "2+ years of frontend development experience",
        "Expert knowledge of React and TypeScript",
        "Strong CSS and responsive design skills",
        "Experience with modern build tools",
      ],
      salary: "$100,000 - $150,000",
    },
    {
      id: "4",
      title: "Backend Engineer",
      department: "Engineering",
      category: "Engineering",
      type: "Full-time",
      location: "Remote",
      experience: "4+ years",
      skills: ["Node.js", "Python", "PostgreSQL", "Redis", "Kubernetes"],
      description:
        "Build scalable backend systems for financial data processing.",
      responsibilities: [
        "Design and implement scalable APIs",
        "Optimize database performance and queries",
        "Implement real-time data processing pipelines",
        "Ensure system reliability and uptime",
      ],
      requirements: [
        "4+ years of backend development experience",
        "Strong knowledge of databases and caching",
        "Experience with microservices architecture",
        "Knowledge of financial data systems preferred",
      ],
      salary: "$130,000 - $190,000",
    },
    {
      id: "5",
      title: "DevOps Engineer",
      department: "Engineering",
      category: "Engineering",
      type: "Full-time",
      location: "Remote",
      experience: "3+ years",
      skills: ["AWS", "Kubernetes", "Docker", "Terraform", "Jenkins"],
      description: "Manage infrastructure and deployment pipelines.",
      responsibilities: [
        "Maintain and scale cloud infrastructure",
        "Implement CI/CD pipelines",
        "Monitor system performance and reliability",
        "Automate deployment and scaling processes",
      ],
      requirements: [
        "3+ years of DevOps experience",
        "Strong knowledge of AWS and Kubernetes",
        "Experience with infrastructure as code",
        "Understanding of security best practices",
      ],
      salary: "$125,000 - $175,000",
    },

    // Product Positions
    {
      id: "6",
      title: "Senior Product Manager",
      department: "Product",
      category: "Product",
      type: "Full-time",
      location: "New York, NY / Remote",
      experience: "4+ years",
      skills: ["Strategy", "Analytics", "Roadmapping", "User Research"],
      description:
        "Drive product strategy and roadmap for our trading platform.",
      responsibilities: [
        "Define product vision and strategy",
        "Manage product roadmap and prioritization",
        "Collaborate with engineering and design teams",
        "Conduct user research and market analysis",
      ],
      requirements: [
        "4+ years of product management experience",
        "Experience with B2B SaaS products",
        "Strong analytical and communication skills",
        "Fintech or trading platform experience preferred",
      ],
      salary: "$140,000 - $200,000",
    },
    {
      id: "7",
      title: "Product Analyst",
      department: "Product",
      category: "Product",
      type: "Full-time",
      location: "Remote",
      experience: "2+ years",
      skills: ["SQL", "Python", "Tableau", "A/B Testing"],
      description:
        "Analyze user behavior and product metrics to drive decisions.",
      responsibilities: [
        "Conduct product analytics and user research",
        "Design and analyze A/B tests",
        "Create dashboards and reports",
        "Support product team with data insights",
      ],
      requirements: [
        "2+ years of product analytics experience",
        "Strong SQL and data analysis skills",
        "Experience with analytics tools",
        "Understanding of product metrics",
      ],
      salary: "$90,000 - $130,000",
    },

    // Design Positions
    {
      id: "8",
      title: "Senior UI/UX Designer",
      department: "Design",
      category: "Design",
      type: "Full-time",
      location: "Remote",
      experience: "4+ years",
      skills: ["Figma", "Prototyping", "User Research", "Design Systems"],
      description: "Design intuitive interfaces for our trading platform.",
      responsibilities: [
        "Design user interfaces for web and mobile applications",
        "Create design systems and component libraries",
        "Conduct user research and usability testing",
        "Collaborate with product and engineering teams",
      ],
      requirements: [
        "4+ years of UI/UX design experience",
        "Proficiency in Figma and design tools",
        "Strong portfolio of digital products",
        "Experience with design systems",
      ],
      salary: "$120,000 - $170,000",
    },
    {
      id: "9",
      title: "Product Designer",
      department: "Design",
      category: "Design",
      type: "Full-time",
      location: "San Francisco, CA / Remote",
      experience: "3+ years",
      skills: ["Figma", "Sketch", "Prototyping", "User Testing"],
      description: "Create user-centered designs for financial products.",
      responsibilities: [
        "Design end-to-end user experiences",
        "Create wireframes and interactive prototypes",
        "Conduct user interviews and testing",
        "Iterate on designs based on feedback",
      ],
      requirements: [
        "3+ years of product design experience",
        "Strong portfolio showcasing UX process",
        "Experience with fintech or complex products",
        "Excellent communication skills",
      ],
      salary: "$110,000 - $160,000",
    },

    // Marketing Positions
    {
      id: "10",
      title: "Digital Marketing Manager",
      department: "Marketing",
      category: "Marketing",
      type: "Full-time",
      location: "Remote",
      experience: "3+ years",
      skills: ["SEO", "PPC", "Content Marketing", "Analytics"],
      description: "Drive digital marketing campaigns and growth initiatives.",
      responsibilities: [
        "Develop and execute digital marketing strategies",
        "Manage PPC campaigns and SEO optimization",
        "Create content marketing strategies",
        "Analyze campaign performance and ROI",
      ],
      requirements: [
        "3+ years of digital marketing experience",
        "Experience with Google Ads and Analytics",
        "Strong analytical and creative skills",
        "Fintech marketing experience preferred",
      ],
      salary: "$85,000 - $125,000",
    },
    {
      id: "11",
      title: "Content Marketing Specialist",
      department: "Marketing",
      category: "Marketing",
      type: "Full-time",
      location: "Remote",
      experience: "2+ years",
      skills: ["Content Writing", "SEO", "Social Media", "Email Marketing"],
      description: "Create compelling content to engage our trading community.",
      responsibilities: [
        "Write blog posts and educational content",
        "Manage social media channels",
        "Develop email marketing campaigns",
        "Collaborate with design team on content assets",
      ],
      requirements: [
        "2+ years of content marketing experience",
        "Excellent writing and editing skills",
        "Understanding of financial markets preferred",
        "Experience with content management systems",
      ],
      salary: "$70,000 - $100,000",
    },

    // Sales Positions
    {
      id: "12",
      title: "Enterprise Sales Representative",
      department: "Sales",
      category: "Sales",
      type: "Full-time",
      location: "New York, NY / Remote",
      experience: "3+ years",
      skills: ["B2B Sales", "CRM", "Negotiation", "Presentations"],
      description:
        "Drive enterprise sales and build relationships with institutional clients.",
      responsibilities: [
        "Identify and pursue enterprise sales opportunities",
        "Conduct product demos and presentations",
        "Negotiate contracts and close deals",
        "Maintain relationships with existing clients",
      ],
      requirements: [
        "3+ years of B2B sales experience",
        "Track record of meeting sales targets",
        "Experience selling to financial institutions",
        "Strong communication and presentation skills",
      ],
      salary: "$100,000 - $200,000 + Commission",
    },
    {
      id: "13",
      title: "Sales Development Representative",
      department: "Sales",
      category: "Sales",
      type: "Full-time",
      location: "Remote",
      experience: "1+ years",
      skills: ["Lead Generation", "CRM", "Cold Calling", "Email Outreach"],
      description: "Generate and qualify leads for the sales team.",
      responsibilities: [
        "Research and identify potential customers",
        "Conduct cold calls and email outreach",
        "Qualify leads and schedule demos",
        "Maintain accurate records in CRM",
      ],
      requirements: [
        "1+ years of sales development experience",
        "Strong communication and interpersonal skills",
        "Experience with sales tools and CRM",
        "Goal-oriented and self-motivated",
      ],
      salary: "$60,000 - $80,000 + Commission",
    },

    // Operations Positions
    {
      id: "14",
      title: "Operations Manager",
      department: "Operations",
      category: "Operations",
      type: "Full-time",
      location: "San Francisco, CA / Remote",
      experience: "4+ years",
      skills: ["Project Management", "Process Optimization", "Analytics"],
      description: "Streamline operations and improve business processes.",
      responsibilities: [
        "Optimize business processes and workflows",
        "Manage cross-functional projects",
        "Analyze operational metrics and KPIs",
        "Implement process improvements",
      ],
      requirements: [
        "4+ years of operations experience",
        "Strong project management skills",
        "Experience with process optimization",
        "Data-driven decision making",
      ],
      salary: "$95,000 - $140,000",
    },

    // Finance Positions
    {
      id: "15",
      title: "Financial Analyst",
      department: "Finance",
      category: "Finance",
      type: "Full-time",
      location: "New York, NY / Remote",
      experience: "2+ years",
      skills: ["Financial Modeling", "Excel", "SQL", "Financial Reporting"],
      description: "Support financial planning and analysis initiatives.",
      responsibilities: [
        "Create financial models and forecasts",
        "Prepare monthly and quarterly reports",
        "Analyze business performance metrics",
        "Support budgeting and planning processes",
      ],
      requirements: [
        "2+ years of financial analysis experience",
        "Strong Excel and financial modeling skills",
        "Understanding of financial markets",
        "CFA or related certification preferred",
      ],
      salary: "$80,000 - $120,000",
    },

    // Support Positions
    {
      id: "16",
      title: "Customer Success Manager",
      department: "Support",
      category: "Support",
      type: "Full-time",
      location: "Remote",
      experience: "2+ years",
      skills: ["Customer Relations", "Problem Solving", "CRM", "Training"],
      description: "Ensure customer satisfaction and drive product adoption.",
      responsibilities: [
        "Onboard new customers and provide training",
        "Monitor customer health and usage metrics",
        "Resolve customer issues and concerns",
        "Identify upselling and expansion opportunities",
      ],
      requirements: [
        "2+ years of customer success experience",
        "Strong communication and problem-solving skills",
        "Experience with SaaS products",
        "Customer-focused mindset",
      ],
      salary: "$75,000 - $110,000",
    },
  ];

  const categories = [
    "all",
    "Engineering",
    "Product",
    "Design",
    "Marketing",
    "Sales",
    "Operations",
    "Finance",
    "Support",
  ];

  const benefits = [
    {
      icon: DollarSign,
      title: "Competitive Salary",
      description: "Market-leading compensation packages",
    },
    {
      icon: Shield,
      title: "Health & Wellness",
      description: "Comprehensive health, dental, and vision insurance",
    },
    {
      icon: Rocket,
      title: "Stock Options",
      description: "Equity participation in our growing company",
    },
    {
      icon: Coffee,
      title: "Flexible Schedule",
      description: "Work-life balance with flexible hours",
    },
    {
      icon: Wifi,
      title: "Remote-First",
      description: "Work from anywhere with our remote-first culture",
    },
    {
      icon: GraduationCap,
      title: "Learning Budget",
      description: "$3,000 annual budget for courses and conferences",
    },
    {
      icon: Car,
      title: "Commuter Benefits",
      description: "Transportation and parking assistance",
    },
    {
      icon: Globe,
      title: "Global Team",
      description: "Collaborate with talented people worldwide",
    },
  ];

  const filteredPositions =
    selectedCategory === "all"
      ? positions
      : positions.filter((position) => position.category === selectedCategory);

  const handleApply = (position: Position) => {
    setSelectedPosition(position);
    setShowApplicationModal(true);
  };

  const handleApplicationSubmit = async () => {
    try {
      const emailContent = `Application for ${selectedPosition?.title}

Name: ${applicationData.fullName}
Email: ${applicationData.email}
Phone: ${applicationData.phone}
Portfolio: ${applicationData.portfolio}

Cover Letter:
${applicationData.coverLetter}

Position: ${selectedPosition?.title}
Department: ${selectedPosition?.department}`;

      const subject = `Job Application - ${selectedPosition?.title} - ${applicationData.fullName}`;
      const mailtoUrl = `mailto:careers@stockvision.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailContent)}`;

      window.open(mailtoUrl, "_blank");
      setShowApplicationModal(false);

      // Reset form
      setApplicationData({
        fullName: "",
        email: "",
        phone: "",
        portfolio: "",
        coverLetter: "",
        resume: null,
      });
    } catch (error) {
      console.error("Application submission error:", error);
    }
  };

  const handleResumeSubmit = () => {
    try {
      const emailContent = `General Application - Stock Vision Career Opportunity

CANDIDATE INFORMATION:
Name: ${resumeFormData.fullName}
Email: ${resumeFormData.email}
Phone: ${resumeFormData.phone}
Location: ${resumeFormData.location}
LinkedIn: ${resumeFormData.linkedIn}
Portfolio: ${resumeFormData.portfolio}

PROFESSIONAL BACKGROUND:
Current Role: ${resumeFormData.currentRole}
Experience: ${resumeFormData.experience}
Available From: ${resumeFormData.availableFrom}
Salary Expectation: ${resumeFormData.salaryExpectation}

INTERESTED ROLES:
${resumeFormData.interestedRoles.join(", ")}

COVER LETTER:
${resumeFormData.coverLetter}

Resume file: ${resumeFormData.resume ? resumeFormData.resume.name : "Will be attached separately"}

---
Submitted via Stock Vision Careers Portal`;

      const subject = `General Application - ${resumeFormData.fullName} - Multiple Roles`;
      const mailtoUrl = `mailto:careers@stockvision.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailContent)}`;

      window.open(mailtoUrl, "_blank");
      setShowResumeModal(false);

      // Reset form
      setResumeFormData({
        fullName: "",
        email: "",
        phone: "",
        location: "",
        currentRole: "",
        experience: "",
        linkedIn: "",
        portfolio: "",
        coverLetter: "",
        interestedRoles: [],
        availableFrom: "",
        salaryExpectation: "",
        resume: null,
      });

      alert(
        "✅ Resume form submitted successfully! Please attach your resume to the email.",
      );
    } catch (error) {
      console.error("Resume submission error:", error);
    }
  };

  const toggleInterestedRole = (role: string) => {
    setResumeFormData((prev) => ({
      ...prev,
      interestedRoles: prev.interestedRoles.includes(role)
        ? prev.interestedRoles.filter((r) => r !== role)
        : [...prev.interestedRoles, role],
    }));
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <GlobalAnimatedBackground variant="careers">
        <Navigation />

        {/* Hero Section */}
        <section className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <Badge className="mb-6 bg-cyber-blue/20 text-cyber-blue border-cyber-blue/30">
                We're Hiring! {positions.length} Open Positions
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyber-blue via-white to-cyber-purple bg-clip-text text-transparent">
                Join Our Mission
              </h1>
              <p className="text-xl text-cyber-blue/80 mb-8 max-w-3xl mx-auto">
                Help us democratize advanced trading analytics through AI and
                build the future of financial technology.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  onClick={() => setShowResumeModal(true)}
                  className="bg-gradient-to-r from-cyber-blue to-cyber-purple hover:from-cyber-blue-dark hover:to-cyber-purple-dark text-white"
                >
                  <Briefcase className="h-5 w-5 mr-2" />
                  Send Your Resume
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => (window.location.href = "/contact")}
                  className="border-cyber-green/30 text-cyber-green hover:bg-cyber-green/10"
                >
                  <Heart className="h-5 w-5 mr-2" />
                  Contact Us
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="pb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <Button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  variant={
                    selectedCategory === category ? "default" : "outline"
                  }
                  className={`${
                    selectedCategory === category
                      ? "bg-cyber-blue text-white"
                      : "border-cyber-blue/30 text-cyber-blue hover:bg-cyber-blue/10"
                  }`}
                >
                  {category === "all" ? "All Departments" : category}
                  {category !== "all" && (
                    <Badge className="ml-2 bg-white/20">
                      {positions.filter((p) => p.category === category).length}
                    </Badge>
                  )}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                Open Positions
                <Badge className="ml-4 bg-cyber-green/20 text-cyber-green border-cyber-green/30">
                  {filteredPositions.length} Available
                </Badge>
              </h2>
              <p className="text-cyber-blue/80 text-lg">
                Join our growing team and make an impact
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredPositions.map((position, index) => (
                <motion.div
                  key={position.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group"
                >
                  <Card className="p-6 bg-white/10 backdrop-blur-md border border-cyber-blue/20 hover:border-cyber-blue/40 transition-all duration-300 shadow-cyber h-full">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-bold text-white group-hover:text-cyber-blue transition-colors">
                            {position.title}
                          </h3>
                          {position.urgent && (
                            <Badge className="bg-cyber-red/20 text-cyber-red border-cyber-red/30 text-xs animate-pulse">
                              Urgent
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-white/60 mb-3">
                          <div className="flex items-center space-x-1">
                            <Briefcase className="h-4 w-4" />
                            <span>{position.department}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{position.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{position.experience}</span>
                          </div>
                        </div>
                      </div>
                      <Badge className="bg-cyber-green/20 text-cyber-green border-cyber-green/30">
                        {position.type}
                      </Badge>
                    </div>

                    <p className="text-white/70 mb-4">{position.description}</p>

                    <div className="mb-4">
                      <h4 className="text-white font-medium mb-2">
                        Key Skills:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {position.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="outline"
                            className="border-cyber-purple/30 text-cyber-purple/80 text-xs"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="text-cyber-green font-semibold">
                        {position.salary}
                      </div>
                      <Button
                        onClick={() => handleApply(position)}
                        className="bg-cyber-blue hover:bg-cyber-blue/80 text-white"
                      >
                        Apply Now
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                Why Work With Us?
              </h2>
              <p className="text-cyber-blue/80 text-lg">
                We believe in taking care of our team
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                >
                  <Card className="p-6 bg-white/10 backdrop-blur-md border border-cyber-green/20 hover:border-cyber-green/40 transition-all duration-300 text-center group">
                    <div className="p-3 bg-cyber-green/20 rounded-xl w-fit mx-auto mb-4 group-hover:bg-cyber-green/30 transition-colors">
                      <benefit.icon className="h-6 w-6 text-cyber-green" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-white/60 text-sm">
                      {benefit.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </GlobalAnimatedBackground>

      {/* Job Application Modal */}
      <AnimatePresence>
        {showApplicationModal && selectedPosition && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowApplicationModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-cyber-dark border border-cyber-blue/30 rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    Apply for {selectedPosition.title}
                  </h3>
                  <p className="text-cyber-blue/80">
                    {selectedPosition.department} • {selectedPosition.location}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowApplicationModal(false)}
                  className="text-white/70 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-white mb-2 block">Full Name *</Label>
                    <Input
                      placeholder="John Doe"
                      value={applicationData.fullName}
                      onChange={(e) =>
                        setApplicationData({
                          ...applicationData,
                          fullName: e.target.value,
                        })
                      }
                      className="bg-white/10 border-cyber-blue/30 text-white placeholder-white/50"
                    />
                  </div>
                  <div>
                    <Label className="text-white mb-2 block">Email *</Label>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      value={applicationData.email}
                      onChange={(e) =>
                        setApplicationData({
                          ...applicationData,
                          email: e.target.value,
                        })
                      }
                      className="bg-white/10 border-cyber-blue/30 text-white placeholder-white/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-white mb-2 block">Phone</Label>
                    <Input
                      placeholder="+1 (555) 123-4567"
                      value={applicationData.phone}
                      onChange={(e) =>
                        setApplicationData({
                          ...applicationData,
                          phone: e.target.value,
                        })
                      }
                      className="bg-white/10 border-cyber-blue/30 text-white placeholder-white/50"
                    />
                  </div>
                  <div>
                    <Label className="text-white mb-2 block">
                      Portfolio/Website
                    </Label>
                    <Input
                      placeholder="https://yourportfolio.com"
                      value={applicationData.portfolio}
                      onChange={(e) =>
                        setApplicationData({
                          ...applicationData,
                          portfolio: e.target.value,
                        })
                      }
                      className="bg-white/10 border-cyber-blue/30 text-white placeholder-white/50"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-white mb-2 block">
                    Cover Letter *
                  </Label>
                  <Textarea
                    placeholder="Tell us why you're perfect for this role..."
                    value={applicationData.coverLetter}
                    onChange={(e) =>
                      setApplicationData({
                        ...applicationData,
                        coverLetter: e.target.value,
                      })
                    }
                    className="bg-white/10 border-cyber-blue/30 text-white placeholder-white/50 min-h-[120px]"
                    rows={6}
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-6">
                  <Button
                    variant="outline"
                    onClick={() => setShowApplicationModal(false)}
                    className="border-white/30 text-white hover:bg-white/10"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleApplicationSubmit}
                    className="bg-cyber-green hover:bg-cyber-green/80 text-white"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Submit Application
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Resume Modal */}
      <AnimatePresence>
        {showResumeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowResumeModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-cyber-dark border border-cyber-green/30 rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    Send Your Resume
                  </h3>
                  <p className="text-cyber-green/80">
                    Apply for multiple positions
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowResumeModal(false)}
                  className="text-white/70 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <div className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-4">
                    Personal Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-white mb-2 block">
                        Full Name *
                      </Label>
                      <Input
                        placeholder="John Doe"
                        value={resumeFormData.fullName}
                        onChange={(e) =>
                          setResumeFormData({
                            ...resumeFormData,
                            fullName: e.target.value,
                          })
                        }
                        className="bg-white/10 border-cyber-green/30 text-white placeholder-white/50"
                      />
                    </div>
                    <div>
                      <Label className="text-white mb-2 block">Email *</Label>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        value={resumeFormData.email}
                        onChange={(e) =>
                          setResumeFormData({
                            ...resumeFormData,
                            email: e.target.value,
                          })
                        }
                        className="bg-white/10 border-cyber-green/30 text-white placeholder-white/50"
                      />
                    </div>
                    <div>
                      <Label className="text-white mb-2 block">Phone *</Label>
                      <Input
                        placeholder="+1 (555) 123-4567"
                        value={resumeFormData.phone}
                        onChange={(e) =>
                          setResumeFormData({
                            ...resumeFormData,
                            phone: e.target.value,
                          })
                        }
                        className="bg-white/10 border-cyber-green/30 text-white placeholder-white/50"
                      />
                    </div>
                    <div>
                      <Label className="text-white mb-2 block">Location</Label>
                      <Input
                        placeholder="City, State/Country"
                        value={resumeFormData.location}
                        onChange={(e) =>
                          setResumeFormData({
                            ...resumeFormData,
                            location: e.target.value,
                          })
                        }
                        className="bg-white/10 border-cyber-green/30 text-white placeholder-white/50"
                      />
                    </div>
                  </div>
                </div>

                {/* Professional Information */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-4">
                    Professional Background
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-white mb-2 block">
                        Current Role *
                      </Label>
                      <Input
                        placeholder="Senior Software Engineer"
                        value={resumeFormData.currentRole}
                        onChange={(e) =>
                          setResumeFormData({
                            ...resumeFormData,
                            currentRole: e.target.value,
                          })
                        }
                        className="bg-white/10 border-cyber-green/30 text-white placeholder-white/50"
                      />
                    </div>
                    <div>
                      <Label className="text-white mb-2 block">
                        Years of Experience *
                      </Label>
                      <Input
                        placeholder="5 years"
                        value={resumeFormData.experience}
                        onChange={(e) =>
                          setResumeFormData({
                            ...resumeFormData,
                            experience: e.target.value,
                          })
                        }
                        className="bg-white/10 border-cyber-green/30 text-white placeholder-white/50"
                      />
                    </div>
                    <div>
                      <Label className="text-white mb-2 block">
                        LinkedIn Profile
                      </Label>
                      <Input
                        placeholder="https://linkedin.com/in/yourprofile"
                        value={resumeFormData.linkedIn}
                        onChange={(e) =>
                          setResumeFormData({
                            ...resumeFormData,
                            linkedIn: e.target.value,
                          })
                        }
                        className="bg-white/10 border-cyber-green/30 text-white placeholder-white/50"
                      />
                    </div>
                    <div>
                      <Label className="text-white mb-2 block">
                        Portfolio/Website
                      </Label>
                      <Input
                        placeholder="https://yourportfolio.com"
                        value={resumeFormData.portfolio}
                        onChange={(e) =>
                          setResumeFormData({
                            ...resumeFormData,
                            portfolio: e.target.value,
                          })
                        }
                        className="bg-white/10 border-cyber-green/30 text-white placeholder-white/50"
                      />
                    </div>
                  </div>
                </div>

                {/* Interested Roles */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-4">
                    Interested Roles *
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {categories
                      .filter((cat) => cat !== "all")
                      .map((category) => (
                        <Button
                          key={category}
                          variant="outline"
                          onClick={() => toggleInterestedRole(category)}
                          className={`justify-start text-sm ${
                            resumeFormData.interestedRoles.includes(category)
                              ? "bg-cyber-green/20 border-cyber-green/40 text-cyber-green"
                              : "border-white/30 text-white/70 hover:border-white/50"
                          }`}
                        >
                          <CheckCircle
                            className={`h-4 w-4 mr-2 ${
                              resumeFormData.interestedRoles.includes(category)
                                ? "opacity-100"
                                : "opacity-0"
                            }`}
                          />
                          {category}
                        </Button>
                      ))}
                  </div>
                </div>

                {/* Additional Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-white mb-2 block">
                      Available From
                    </Label>
                    <Input
                      type="date"
                      value={resumeFormData.availableFrom}
                      onChange={(e) =>
                        setResumeFormData({
                          ...resumeFormData,
                          availableFrom: e.target.value,
                        })
                      }
                      className="bg-white/10 border-cyber-green/30 text-white"
                    />
                  </div>
                  <div>
                    <Label className="text-white mb-2 block">
                      Salary Expectation
                    </Label>
                    <Input
                      placeholder="$80,000 - $120,000"
                      value={resumeFormData.salaryExpectation}
                      onChange={(e) =>
                        setResumeFormData({
                          ...resumeFormData,
                          salaryExpectation: e.target.value,
                        })
                      }
                      className="bg-white/10 border-cyber-green/30 text-white placeholder-white/50"
                    />
                  </div>
                </div>

                {/* Cover Letter */}
                <div>
                  <Label className="text-white mb-2 block">
                    Cover Letter *
                  </Label>
                  <Textarea
                    placeholder="Tell us about yourself, your experience, and why you're interested in Stock Vision..."
                    value={resumeFormData.coverLetter}
                    onChange={(e) =>
                      setResumeFormData({
                        ...resumeFormData,
                        coverLetter: e.target.value,
                      })
                    }
                    className="bg-white/10 border-cyber-green/30 text-white placeholder-white/50 min-h-[120px]"
                    rows={6}
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-6">
                  <Button
                    variant="outline"
                    onClick={() => setShowResumeModal(false)}
                    className="border-white/30 text-white hover:bg-white/10"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleResumeSubmit}
                    className="bg-cyber-green hover:bg-cyber-green/80 text-white"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Submit Resume
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Careers;
