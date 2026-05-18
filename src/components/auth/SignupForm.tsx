import * as React from "react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { BookOpen, GraduationCap, Mail, Phone, User, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SignupFormProps {
  onContinue: (data: SignupData) => void;
  isLoading?: boolean;
}

export interface SignupData {
  fullName: string;
  course: string;
  standard: string;
  mobile: string;
  email: string;
}

const SignupForm = ({ onContinue, isLoading }: SignupFormProps) => {
  const [formData, setFormData] = React.useState<SignupData>({
    fullName: "",
    course: "GSEB",
    standard: "",
    mobile: "",
    email: "",
  });
  
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);

  const [errors, setErrors] = React.useState<Partial<SignupData>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const newErrors: Partial<SignupData> = {};
    if (!formData.fullName) newErrors.fullName = "Full Name is required";
    if (!formData.standard) newErrors.standard = "Standard is required";
    if (!formData.mobile) newErrors.mobile = "Mobile Number is required";
    if (!formData.email) newErrors.email = "Email ID is required";
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onContinue(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 w-full max-w-sm mx-auto">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Create Account</h1>
        <p className="text-zinc-400 text-sm">Fill in your details to get started.</p>
      </div>

      <Input
        label="Full Name"
        name="fullName"
        placeholder="John Doe"
        icon={<User size={18} />}
        value={formData.fullName}
        onChange={handleChange}
        error={errors.fullName}
      />

      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-300 block">Course</label>
        <div className="relative flex items-center rounded-xl bg-zinc-800/50 border border-zinc-800 backdrop-blur-sm">
          <div className="pl-4 text-zinc-500">
            <BookOpen size={18} />
          </div>
          <input
            type="text"
            name="course"
            value={formData.course}
            readOnly
            className="w-full bg-transparent text-zinc-400 px-4 py-3 text-sm focus:outline-none rounded-xl pl-2 cursor-not-allowed"
          />
        </div>
      </div>

      <div className="space-y-2 relative">
        <label className="text-sm font-medium text-zinc-300 block">Standard</label>
        <div
          className="relative flex items-center rounded-xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm cursor-pointer"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <div className="pl-4 text-zinc-500">
            <GraduationCap size={18} />
          </div>
          <div className="w-full text-white px-4 py-3 text-sm focus:outline-none rounded-xl pl-2">
            {formData.standard ? `Standard ${formData.standard}` : "Select Standard"}
          </div>
          <div className="absolute right-4 text-zinc-500">
            <ChevronDown size={18} className={`transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`} />
          </div>
        </div>

        <AnimatePresence>
          {isDropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute z-50 w-full mt-1 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-lg"
            >
              {["10", "11", "12"].map((std) => (
                <div
                  key={std}
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, standard: std }));
                    setIsDropdownOpen(false);
                    setErrors((prev) => ({ ...prev, standard: "" }));
                  }}
                  className="px-4 py-3 text-sm text-white hover:bg-zinc-800 cursor-pointer transition-colors"
                >
                  Standard {std}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        {errors.standard && (
          <p className="text-xs text-red-400 mt-1">{errors.standard}</p>
        )}
      </div>

      <Input
        label="Mobile Number"
        name="mobile"
        placeholder="+91 9876543210"
        icon={<Phone size={18} />}
        value={formData.mobile}
        onChange={handleChange}
        error={errors.mobile}
      />

      <Input
        label="Email ID"
        name="email"
        type="email"
        placeholder="john@example.com"
        icon={<Mail size={18} />}
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
      />

      <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
        Send OTP
      </Button>
    </form>
  );
};

export { SignupForm };
