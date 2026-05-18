"use client";

import * as React from "react";
import { Sidebar } from "@/src/components/dashboard/Sidebar";
import { TopNavbar } from "@/src/components/dashboard/TopNavbar";
import { Card } from "@/src/components/ui/Card";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";
import { User, Mail, Phone, GraduationCap, BookOpen, AtSign, Save, Lock } from "lucide-react";
import { userService } from "@/src/services/user.service";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";
import { UpdatePasswordModal } from "@/src/components/ui/UpdatePasswordModal";

export default function ProfilePage() {
  const [user, setUser] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isSaving, setIsSaving] = React.useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = React.useState(false);
  const [formData, setFormData] = React.useState({
    fullName: "",
    mobile: "",
    standard: "",
  });

  const fetchProfile = async () => {
    try {
      const response = await userService.getProfile();
      setUser(response.data.user);
      setFormData({
        fullName: response.data.user.fullName || "",
        mobile: response.data.user.mobile || "",
        standard: response.data.user.standard || "",
      });
    } catch (error: any) {
      toast.error("Failed to fetch profile");
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    fetchProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await userService.updateProfile(formData);
      toast.success("Profile updated successfully");
      await fetchProfile();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-black">
        <Sidebar />
        <div className="flex-1 ml-64 flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-black text-white font-sans">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <TopNavbar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">My Profile</h1>
              <p className="text-zinc-500">Manage your account information and preferences.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Profile Card */}
              <Card className="col-span-1 p-8 h-fit flex flex-col items-center text-center border-zinc-800/50" glow>
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-3xl font-bold text-white mb-6 shadow-lg shadow-indigo-500/20">
                  {user?.fullName?.charAt(0) || "U"}
                </div>
                <h2 className="text-xl font-bold text-white mb-1">{user?.fullName}</h2>
                <p className="text-zinc-500 text-sm mb-6">@{user?.username}</p>
                <div className="w-full h-[1px] bg-zinc-800 mb-6" />
                <div className="w-full space-y-4">
                  <div className="flex items-center gap-3 text-sm text-zinc-400">
                    <BookOpen size={16} className="text-indigo-400" />
                    <span>Board: {user?.board || "GSEB"}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-zinc-400">
                    <GraduationCap size={16} className="text-purple-400" />
                    <span>Standard: {user?.standard || "N/A"}</span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-8 border-zinc-800 text-white hover:bg-zinc-900"
                  onClick={() => setIsPasswordModalOpen(true)}
                >
                  <Lock size={16} className="mr-2" />
                  Update Password
                </Button>
              </Card>

              {/* Edit Form */}
              <Card className="col-span-1 md:col-span-2 p-8 border-zinc-800/50" glow>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-bold text-white">General Information</h2>
                  <Button onClick={handleSave} isLoading={isSaving} size="sm">
                    <Save size={16} className="mr-2" />
                    Save Changes
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Readonly Fields */}
                  <Input
                    label="Username"
                    value={user?.username}
                    readOnly
                    icon={<AtSign size={18} />}
                    className="bg-zinc-900/30 text-zinc-500 cursor-not-allowed"
                  />
                  <Input
                    label="Email Address"
                    value={user?.email}
                    readOnly
                    icon={<Mail size={18} />}
                    className="bg-zinc-900/30 text-zinc-500 cursor-not-allowed"
                  />
                  <Input
                    label="Board / Course"
                    value={user?.board || "GSEB"}
                    readOnly
                    icon={<BookOpen size={18} />}
                    className="bg-zinc-900/30 text-zinc-500 cursor-not-allowed"
                  />

                  {/* Editable Fields */}
                  <Input
                    label="Full Name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    icon={<User size={18} />}
                    placeholder="Enter your full name"
                  />
                  <Input
                    label="Mobile Number"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    icon={<Phone size={18} />}
                    placeholder="+91 9876543210"
                  />
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300 block">Standard</label>
                    <div className="relative flex items-center rounded-xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm">
                      <div className="pl-4 text-zinc-500">
                        <GraduationCap size={18} />
                      </div>
                      <select
                        name="standard"
                        value={formData.standard}
                        onChange={handleChange as any}
                        className="w-full bg-transparent text-white px-4 py-3 text-sm focus:outline-none rounded-xl pl-2 appearance-none cursor-pointer"
                      >
                        <option value="" disabled className="bg-zinc-900">Select Standard</option>
                        <option value="10" className="bg-zinc-900">Standard 10</option>
                        <option value="11" className="bg-zinc-900">Standard 11</option>
                        <option value="12" className="bg-zinc-900">Standard 12</option>
                      </select>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>

      <UpdatePasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
      />
    </div>
  );
}
