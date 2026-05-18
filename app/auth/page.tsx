"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LoginForm } from "@/src/components/auth/LoginForm";
import { SignupForm, SignupData } from "@/src/components/auth/SignupForm";
import { PasswordSetupForm } from "@/src/components/auth/PasswordSetupForm";
import { OTPModal } from "@/src/components/auth/OTPModal";
import { AuthIllustration } from "@/src/components/auth/AuthIllustration";
import { AuthTabs } from "@/src/components/auth/AuthTabs";
import BackgroundGlow from "@/src/components/ui/BackgroundGlow";
import { Card } from "@/src/components/ui/Card";
import { toast } from "react-hot-toast";
import { authService } from "../../src/services/auth.service";
import { ForgotPasswordModal } from "@/src/components/auth/ForgotPasswordModal";
import { useAuth } from "@/src/context/AuthContext";

export default function AuthPage() {
  const { signup: authSignup } = useAuth();
  const [mode, setMode] = React.useState<"login" | "signup">("login");
  const [signupStep, setSignupStep] = React.useState(1);
  const [isOtpModalOpen, setIsOtpModalOpen] = React.useState(false);
  const [isForgotModalOpen, setIsForgotModalOpen] = React.useState(false);
  const [signupData, setSignupData] = React.useState<SignupData | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMode = () => {
    setMode(mode === "login" ? "signup" : "login");
    setSignupStep(1); // Reset signup step when toggling
  };

  if (!mounted) {
    return null;
  }

  const handleSignupContinue = async (data: SignupData) => {
    setIsSubmitting(true);
    try {
      const payload = {
        fullName: data.fullName,
        email: data.email,
        mobile: data.mobile,
        standard: data.standard,
        board: data.course || "GSEB"
      };

      const response = await authService.sendOtp(payload);
      setSignupData(data);
      setIsOtpModalOpen(true);
      toast.success(response.message || "OTP sent successfully!");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to send OTP. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOtpVerify = () => {
    setIsOtpModalOpen(false);
    setSignupStep(3); // Move to password setup
    toast.success("Email verified successfully!");
  };

  const handlePasswordSubmit = async (data: any) => {
    if (!signupData) return;

    setIsSubmitting(true);
    try {
      const payload = {
        fullName: signupData.fullName,
        email: signupData.email,
        mobile: signupData.mobile,
        standard: signupData.standard,
        board: signupData.course || "GSEB",
        username: data.username,
        password: data.password
      };

      await authSignup(payload);
    } catch (error: any) {
      // Error handled in context
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white font-sans flex flex-col items-center justify-center p-4">
      
      {/* Background Gradients */}
      <BackgroundGlow color="indigo" position="top-left" />
      <BackgroundGlow color="purple" position="bottom-right" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-5xl">

        {/* Mobile Header (Hidden on desktop) */}
        <div className="md:hidden w-full max-w-sm mb-6 text-center">
          <h1 className="text-3xl font-bold text-indigo-400 mb-2">EduMitra AI</h1>
          <p className="text-zinc-500 text-sm">Your AI-powered study companion</p>
        </div>

        {/* Mobile Tabs (Hidden on desktop) */}
        <div className="md:hidden mb-4">
          <AuthTabs activeTab={mode} onChange={(tab) => { setMode(tab); setSignupStep(1); }} />
        </div>

        {/* Card Container */}
        <Card className="w-full h-[600px] flex overflow-hidden border-zinc-800/50 shadow-2xl shadow-indigo-500/5" glow>

          {/* Left Side / Sliding Panel for Illustration (Desktop) */}
          <motion.div
            className="hidden md:block absolute top-0 bottom-0 z-20"
            style={{ width: "50%" }}
            animate={{ left: mode === "login" ? "50%" : "0%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <AuthIllustration mode={mode} onToggle={toggleMode} />
          </motion.div>

          {/* Forms Container */}
          <div className="relative w-full h-full flex flex-col md:flex-row">

            {/* Login Form Area */}
            <motion.div
              className="w-full md:w-1/2 h-full flex items-center justify-center p-8"
              animate={{
                opacity: mode === "login" ? 1 : 0,
                x: mode === "login" ? 0 : -20,
                pointerEvents: mode === "login" ? "auto" : "none"
              }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-full max-w-sm">
                <LoginForm onForgotPassword={() => setIsForgotModalOpen(true)} />
              </div>
            </motion.div>

            {/* Signup Form Area */}
            <motion.div
              className="w-full md:w-1/2 h-full flex items-center justify-center p-8 absolute md:relative top-0 left-0"
              animate={{
                opacity: mode === "signup" ? 1 : 0,
                x: mode === "signup" ? 0 : 20,
                pointerEvents: mode === "signup" ? "auto" : "none"
              }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-full max-w-sm">
                <AnimatePresence mode="wait">
                  {signupStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <SignupForm onContinue={handleSignupContinue} isLoading={isSubmitting} />
                    </motion.div>
                  )}

                  {signupStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <PasswordSetupForm onSubmit={handlePasswordSubmit} isLoading={isSubmitting} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

          </div>
        </Card>
      </div>

      {/* OTP Modal */}
      {signupData && (
        <OTPModal
          isOpen={isOtpModalOpen}
          onClose={() => setIsOtpModalOpen(false)}
          onVerify={handleOtpVerify}
          email={signupData.email}
        />
      )}

      {/* Forgot Password Modal */}
      <ForgotPasswordModal 
        isOpen={isForgotModalOpen} 
        onClose={() => setIsForgotModalOpen(false)} 
      />

      {/* Footer */}
      <div className="relative z-10 mt-8 text-center text-zinc-600 text-xs">
        <p>&copy; 2026 EduMitra AI. All rights reserved.</p>
        <div className="mt-2 flex justify-center gap-4">
          <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  );
}
