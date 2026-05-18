import * as React from "react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { Lock, User } from "lucide-react";
import { clsx } from "clsx";

interface PasswordSetupFormProps {
  onSubmit: (data: any) => void;
  isLoading?: boolean;
}

const PasswordSetupForm = ({ onSubmit, isLoading }: PasswordSetupFormProps) => {
  const [formData, setFormData] = React.useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = React.useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [passwordStrength, setPasswordStrength] = React.useState(0);

  const calculateStrength = (pass: string) => {
    let score = 0;
    if (pass.length > 6) score++;
    if (pass.length > 10) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));

    if (name === "password") {
      setPasswordStrength(calculateStrength(value));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = { username: "", password: "", confirmPassword: "" };
    let hasError = false;

    if (!formData.username) {
      newErrors.username = "Username is required";
      hasError = true;
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
      hasError = true;
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
  };

  const getStrengthText = () => {
    if (passwordStrength === 0) return "";
    if (passwordStrength <= 2) return "Weak";
    if (passwordStrength <= 4) return "Medium";
    return "Strong";
  };

  const getStrengthColor = () => {
    if (passwordStrength <= 2) return "bg-red-500";
    if (passwordStrength <= 4) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 w-full max-w-sm mx-auto">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Set Credentials</h1>
        <p className="text-zinc-400 text-sm">Choose a username and a strong password.</p>
      </div>

      <Input
        label="Username"
        name="username"
        placeholder="johndoe123"
        icon={<User size={18} />}
        value={formData.username}
        onChange={handleChange}
        error={errors.username}
      />

      <div>
        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="••••••••"
          icon={<Lock size={18} />}
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />
        
        {/* Password Strength Indicator */}
        {formData.password && (
          <div className="mt-2">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-zinc-500">Strength:</span>
              <span className={clsx("text-xs font-medium", 
                passwordStrength <= 2 ? "text-red-400" : 
                passwordStrength <= 4 ? "text-yellow-400" : "text-green-400"
              )}>
                {getStrengthText()}
              </span>
            </div>
            <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className={clsx("h-full transition-all duration-300", getStrengthColor())}
                style={{ width: `${(passwordStrength / 5) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <Input
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        placeholder="••••••••"
        icon={<Lock size={18} />}
        value={formData.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
      />

      <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
        Create Account
      </Button>
    </form>
  );
};

export { PasswordSetupForm };
