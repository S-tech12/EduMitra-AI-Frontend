import * as React from "react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { Eye, EyeOff, Lock, User } from "lucide-react";
import { FormSection } from "./FormSection";
import { useAuth } from "../../context/AuthContext";

interface LoginFormProps {
  onForgotPassword: () => void;
}

const LoginForm = ({ onForgotPassword }: LoginFormProps) => {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [formData, setFormData] = React.useState({
    usernameOrEmail: "",
    password: "",
  });
  const [errors, setErrors] = React.useState({
    usernameOrEmail: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Simple validation
    let hasError = false;
    const newErrors = { usernameOrEmail: "", password: "" };

    if (!formData.usernameOrEmail) {
      newErrors.usernameOrEmail = "Username or Email is required";
      hasError = true;
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    try {
      await login(formData);
    } catch (err: any) {
      // Error handled in AuthContext
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormSection
        title="Welcome Back"
        description="Please enter your details to sign in."
        className="space-y-6"
      >
        <Input
          label="Username or Email"
          name="usernameOrEmail"
          placeholder="Enter your username or email"
          icon={<User size={18} />}
          value={formData.usernameOrEmail}
          onChange={handleChange}
          error={errors.usernameOrEmail}
        />

        <div className="relative">
          <Input
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            icon={<Lock size={18} />}
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-[38px] text-zinc-500 hover:text-zinc-300 focus:outline-none"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div className="flex items-center justify-end text-sm">
          <button
            type="button"
            onClick={onForgotPassword}
            className="text-indigo-400 hover:text-indigo-300 transition-colors focus:outline-none"
          >
            Forgot password?
          </button>
        </div>

        <Button
          type="submit"
          className="w-full"
          size="lg"
          isLoading={isLoading}
        >
          Sign In
        </Button>
      </FormSection>
    </form>
  );
};

export { LoginForm };
