import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  X,
  Upload,
  Mail,
  User,
  CheckCircle,
  FileText,
  Briefcase,
  MapPin,
  Calendar,
  Star,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ResumeUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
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

const ResumeUploadModal = ({ isOpen, onClose }: ResumeUploadModalProps) => {
  const [formData, setFormData] = useState<FormData>({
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const availableRoles = [
    "Software Engineer",
    "AI/ML Engineer",
    "Data Scientist",
    "Product Manager",
    "UI/UX Designer",
    "DevOps Engineer",
    "Full Stack Developer",
    "Backend Developer",
    "Frontend Developer",
    "QA Engineer",
    "Sales Representative",
    "Marketing Specialist",
    "Business Analyst",
    "Other",
  ];

  const handleRoleToggle = (role: string) => {
    setFormData((prev) => ({
      ...prev,
      interestedRoles: prev.interestedRoles.includes(role)
        ? prev.interestedRoles.filter((r) => r !== role)
        : [...prev.interestedRoles, role],
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type and size
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (!allowedTypes.includes(file.type)) {
        alert("Please upload a PDF or Word document");
        return;
      }

      if (file.size > maxSize) {
        alert("File size should be less than 5MB");
        return;
      }

      setFormData((prev) => ({ ...prev, resume: file }));
    }
  };

  const validateForm = (): string[] => {
    const errors: string[] = [];

    if (!formData.fullName.trim()) errors.push("Full name is required");
    if (!formData.email.trim()) errors.push("Email is required");
    if (!formData.phone.trim()) errors.push("Phone number is required");
    if (!formData.currentRole.trim()) errors.push("Current role is required");
    if (!formData.experience.trim()) errors.push("Experience is required");
    if (formData.interestedRoles.length === 0)
      errors.push("Please select at least one interested role");
    if (!formData.coverLetter.trim()) errors.push("Cover letter is required");

    if (formData.email && !formData.email.includes("@")) {
      errors.push("Please enter a valid email address");
    }

    return errors;
  };

  const handleSubmit = async () => {
    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (validationErrors.length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Create comprehensive email content
      const emailContent = `Dear Stock Vision Hiring Team,

I am excited to apply for opportunities at Stock Vision and contribute to your innovative AI-powered trading platform.

PERSONAL INFORMATION:
Name: ${formData.fullName}
Email: ${formData.email}
Phone: ${formData.phone}
Location: ${formData.location || "Not specified"}
Current Role: ${formData.currentRole}
Years of Experience: ${formData.experience}

PROFESSIONAL PROFILES:
LinkedIn: ${formData.linkedIn || "Not provided"}
Portfolio: ${formData.portfolio || "Not provided"}

ROLE INTERESTS:
${formData.interestedRoles.join(", ")}

AVAILABILITY:
Available From: ${formData.availableFrom || "Immediately"}
Salary Expectation: ${formData.salaryExpectation || "Negotiable"}

COVER LETTER:
${formData.coverLetter}

RESUME:
${formData.resume ? `Resume file: ${formData.resume.name} (${(formData.resume.size / 1024 / 1024).toFixed(2)}MB)` : "Resume file will be attached separately"}

I am passionate about fintech innovation and believe my skills would contribute significantly to Stock Vision's mission. I would welcome the opportunity to discuss how I can help drive your company's success.

Thank you for your consideration. I look forward to hearing from you.

Best regards,
${formData.fullName}

---
Application submitted via Stock Vision Careers Portal - ${new Date().toLocaleString()}`;

      const subject = `Job Application - ${formData.fullName} - ${formData.interestedRoles.join(", ")}`;
      const mailtoUrl = `mailto:careers@stockvision.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailContent)}`;

      // Open email client
      window.open(mailtoUrl, "_blank");

      setIsSubmitting(false);
      setIsSuccess(true);

      // Auto close after success
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        // Reset form
        setFormData({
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
        setErrors([]);
      }, 3000);
    } catch (error) {
      setIsSubmitting(false);
      alert(
        "There was an error submitting your application. Please try again.",
      );
      console.error("Resume upload error:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="w-full max-w-4xl max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <Card className="bg-gradient-to-br from-gray-900/95 via-gray-800/95 to-gray-900/95 backdrop-blur-xl border border-cyber-green/20 shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-cyber-green/20 rounded-xl">
                  <Briefcase className="h-6 w-6 text-cyber-green" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    Apply to Stock Vision
                  </h2>
                  <p className="text-gray-400">
                    Join our innovative team and shape the future of trading
                  </p>
                </div>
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

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-20 h-20 bg-cyber-green/20 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle className="h-10 w-10 text-cyber-green" />
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  Application Submitted!
                </h3>
                <p className="text-gray-400 mb-6">
                  We've received your application and will review it shortly.
                </p>

                <div className="bg-cyber-green/10 rounded-lg p-4 border border-cyber-green/20">
                  <p className="text-cyber-green font-medium">
                    Expected response time: Within 5 business days
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    We'll contact you at {formData.email} with updates
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="p-6 space-y-6">
                {/* Error Messages */}
                {errors.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg"
                  >
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="h-5 w-5 text-red-400 mt-0.5" />
                      <div>
                        <h4 className="text-red-400 font-medium mb-2">
                          Please fix the following errors:
                        </h4>
                        <ul className="list-disc list-inside text-red-300 text-sm space-y-1">
                          {errors.map((error, index) => (
                            <li key={index}>{error}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Basic Information */}
                <Card className="p-6 bg-white/5 border border-gray-700/50">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <User className="h-5 w-5 mr-2 text-cyber-blue" />
                    Personal Information
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-300 mb-2 block">
                        Full Name *
                      </Label>
                      <Input
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            fullName: e.target.value,
                          }))
                        }
                        className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <Label className="text-gray-300 mb-2 block">
                        Email Address *
                      </Label>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <Label className="text-gray-300 mb-2 block">
                        Phone Number *
                      </Label>
                      <Input
                        placeholder="+1 (555) 123-4567"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <Label className="text-gray-300 mb-2 block">
                        Location
                      </Label>
                      <Input
                        placeholder="City, State/Country"
                        value={formData.location}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            location: e.target.value,
                          }))
                        }
                        className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
                      />
                    </div>
                  </div>
                </Card>

                {/* Professional Information */}
                <Card className="p-6 bg-white/5 border border-gray-700/50">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <Briefcase className="h-5 w-5 mr-2 text-cyber-purple" />
                    Professional Background
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <Label className="text-gray-300 mb-2 block">
                        Current Role *
                      </Label>
                      <Input
                        placeholder="Senior Software Engineer"
                        value={formData.currentRole}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            currentRole: e.target.value,
                          }))
                        }
                        className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <Label className="text-gray-300 mb-2 block">
                        Years of Experience *
                      </Label>
                      <Input
                        placeholder="5 years"
                        value={formData.experience}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            experience: e.target.value,
                          }))
                        }
                        className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <Label className="text-gray-300 mb-2 block">
                        LinkedIn Profile
                      </Label>
                      <Input
                        placeholder="https://linkedin.com/in/yourprofile"
                        value={formData.linkedIn}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            linkedIn: e.target.value,
                          }))
                        }
                        className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <Label className="text-gray-300 mb-2 block">
                        Portfolio/Website
                      </Label>
                      <Input
                        placeholder="https://yourportfolio.com"
                        value={formData.portfolio}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            portfolio: e.target.value,
                          }))
                        }
                        className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
                      />
                    </div>
                  </div>

                  {/* Interested Roles */}
                  <div className="mb-4">
                    <Label className="text-gray-300 mb-3 block">
                      Interested Roles *
                    </Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {availableRoles.map((role) => (
                        <motion.button
                          key={role}
                          onClick={() => handleRoleToggle(role)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={cn(
                            "p-2 rounded-lg border text-sm font-medium transition-all duration-200",
                            formData.interestedRoles.includes(role)
                              ? "bg-cyber-green/20 border-cyber-green/40 text-cyber-green"
                              : "bg-gray-800/50 border-gray-600 text-gray-300 hover:border-gray-500",
                          )}
                        >
                          {role}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </Card>

                {/* Resume Upload */}
                <Card className="p-6 bg-white/5 border border-gray-700/50">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <FileText className="h-5 w-5 mr-2 text-cyber-yellow" />
                    Resume & Documents
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <Label className="text-gray-300 mb-2 block">
                        Upload Resume
                      </Label>
                      <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center hover:border-gray-500 transition-colors">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="resume-upload"
                        />
                        <label
                          htmlFor="resume-upload"
                          className="cursor-pointer"
                        >
                          <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-300 mb-1">
                            {formData.resume
                              ? formData.resume.name
                              : "Click to upload your resume"}
                          </p>
                          <p className="text-gray-500 text-sm">
                            PDF, DOC, or DOCX (max 5MB)
                          </p>
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-gray-300 mb-2 block">
                          Available From
                        </Label>
                        <Input
                          type="date"
                          value={formData.availableFrom}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              availableFrom: e.target.value,
                            }))
                          }
                          className="bg-gray-800/50 border-gray-600 text-white"
                        />
                      </div>

                      <div>
                        <Label className="text-gray-300 mb-2 block">
                          Salary Expectation
                        </Label>
                        <Input
                          placeholder="$80,000 - $120,000"
                          value={formData.salaryExpectation}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              salaryExpectation: e.target.value,
                            }))
                          }
                          className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400"
                        />
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Cover Letter */}
                <Card className="p-6 bg-white/5 border border-gray-700/50">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <Mail className="h-5 w-5 mr-2 text-cyber-red" />
                    Cover Letter *
                  </h3>

                  <Textarea
                    placeholder="Tell us why you're excited about joining Stock Vision and how your skills and experience align with our mission..."
                    value={formData.coverLetter}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        coverLetter: e.target.value,
                      }))
                    }
                    className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 min-h-[120px]"
                    rows={6}
                  />
                </Card>

                <Separator className="bg-gray-700/50" />

                {/* Submit Button */}
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-400">
                    <p>
                      We'll review your application and get back to you within 5
                      business days.
                    </p>
                  </div>

                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-cyber-green to-cyber-blue hover:from-cyber-green-dark hover:to-cyber-blue-dark text-white"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        <span>Submitting...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <span>Submit Application</span>
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ResumeUploadModal;
