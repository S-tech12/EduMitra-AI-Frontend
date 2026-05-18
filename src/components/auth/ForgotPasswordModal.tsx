import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, ShieldCheck, ArrowRight, Loader2 } from "lucide-react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { OTPInput } from "./OTPInput";
import { authService } from "../../services/auth.service";
import { toast } from "react-hot-toast";

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ForgotPasswordModal = ({ isOpen, onClose }: ForgotPasswordModalProps) => {
  const [step, setStep] = React.useState<1 | 2>(1);
  const [email, setEmail] = React.useState("");
  const [otp, setOtp] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    setIsLoading(true);
    try {
      const response = await authService.forgotPasswordSendOtp({ email });
      toast.success(response.message || "OTP sent to your email");
      setStep(2);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length < 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    setIsLoading(true);
    try {
      const response = await authService.forgotPasswordVerifyOtp({ email, otp });
      toast.success(response.message || "OTP verified! Reset link sent to your email.");
      onClose();
      // Optionally reset state
      setStep(1);
      setEmail("");
      setOtp("");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Invalid or expired OTP");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden p-8"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-indigo-600/20 rounded-full flex items-center justify-center text-indigo-400 mb-6">
                {step === 1 ? <Mail size={32} /> : <ShieldCheck size={32} />}
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">
                {step === 1 ? "Forgot Password" : "Verify OTP"}
              </h2>
              <p className="text-zinc-400 text-sm mb-8">
                {step === 1
                  ? "Enter your registered email to receive a password reset OTP."
                  : `We've sent a 6-digit code to ${email}. Enter it below.`}
              </p>

              {step === 1 ? (
                <form onSubmit={handleSendOtp} className="w-full space-y-6">
                  <Input
                    label="Email ID"
                    type="email"
                    placeholder="john@example.com"
                    icon={<Mail size={18} />}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Button type="submit" className="w-full" isLoading={isLoading}>
                    Send OTP <ArrowRight size={18} className="ml-2" />
                  </Button>
                </form>
              ) : (
                <div className="w-full space-y-8">
                  <OTPInput onChange={setOtp} length={6} />
                  
                  <div className="flex flex-col gap-4">
                    <Button onClick={handleVerifyOtp} className="w-full" isLoading={isLoading}>
                      Verify & Send Reset Link
                    </Button>
                    <button
                      onClick={() => setStep(1)}
                      className="text-sm text-zinc-500 hover:text-indigo-400 transition-colors"
                    >
                      Back to Email
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export { ForgotPasswordModal };
