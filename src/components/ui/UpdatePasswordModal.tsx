import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, X, ShieldCheck } from "lucide-react";
import { Input } from "./Input";
import { Button } from "./Button";
import { userService } from "../../services/user.service";
import { toast } from "react-hot-toast";

interface UpdatePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const UpdatePasswordModal = ({ isOpen, onClose }: UpdatePasswordModalProps) => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [formData, setFormData] = React.useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.newPassword !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (formData.newPassword.length < 6) {
      toast.error("New password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    try {
      await userService.updatePassword(formData);
      toast.success("Password updated successfully");
      onClose();
      setFormData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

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

            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-16 h-16 bg-indigo-600/20 rounded-full flex items-center justify-center text-indigo-400 mb-6">
                <Lock size={32} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Update Password</h2>
              <p className="text-zinc-400 text-sm">
                Ensure your account is using a long, random password to stay secure.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Current Password"
                name="currentPassword"
                type="password"
                placeholder="••••••••"
                icon={<Lock size={18} />}
                value={formData.currentPassword}
                onChange={handleChange}
                required
              />
              <Input
                label="New Password"
                name="newPassword"
                type="password"
                placeholder="••••••••"
                icon={<ShieldCheck size={18} />}
                value={formData.newPassword}
                onChange={handleChange}
                required
              />
              <Input
                label="Confirm New Password"
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                icon={<ShieldCheck size={18} />}
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  type="button"
                  onClick={onClose}
                  className="w-full border-zinc-800 text-white"
                >
                  Cancel
                </Button>
                <Button type="submit" isLoading={isLoading} className="w-full">
                  Update
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export { UpdatePasswordModal };
