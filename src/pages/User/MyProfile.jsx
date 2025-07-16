import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAuth from "../../hooks/useAuth";
import Loading from "../shared/Loading";
import { User, Mail, Star } from "lucide-react";
import axiosSecure from "../../utils/axiosSecure";

const MyProfile = () => {
  const { user } = useAuth();

  const { data: userData, isLoading } = useQuery({
    queryKey: ["userData", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/${user.email}`);
      return res.data;
    }
  });

  if (isLoading) return <Loading />;

  const badgeColor = userData?.badge === "Gold"
    ? "bg-yellow-400 text-black"
    : userData?.badge === "Silver"
      ? "bg-gray-400 text-black"
      : userData?.badge === "Bronze"
        ? "bg-amber-600 text-white"
        : "bg-gray-300 text-black";

  return (
    <div className="max-w-2xl mx-auto bg-base-100 p-8 rounded-2xl shadow-lg border border-[#e4c590]/30">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <div className="relative group">
          <img
            src={userData?.photoURL}
            alt={userData?.name}
            className="w-32 h-32 rounded-full object-cover border-4 border-[#e4c590] shadow-lg transition-transform duration-300 group-hover:scale-105"
          />
          <span className={`absolute -bottom-2 right-0 px-3 py-1 rounded-full text-xs font-semibold shadow ${badgeColor}`}>
            {userData?.badge || "No Badge"}
          </span>
        </div>

        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-2 text-xl font-bold text-[#d5b277]">
            <User size={20} /> {userData?.name}
          </div>
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
            <Mail size={18} /> {userData?.email}
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Star size={18} className="text-yellow-400" />
            <span className="font-medium">
              {userData?.badge ? `${userData.badge} Member` : "No subscription"}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-gray-300 dark:border-gray-700 pt-6 text-center">
        <p className="text-sm opacity-80">
          Thank you for being with <span className="font-bold text-[#e4c590]">HostelEase</span>!
        </p>
      </div>
    </div>
  );
};

export default MyProfile;
