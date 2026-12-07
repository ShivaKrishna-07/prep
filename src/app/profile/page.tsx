"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { SignOutButton, useUser } from "@clerk/nextjs";
import {
  ArrowLeft,
  GraduationCap,
  LogOut,
  Mail,
  MonitorSmartphone,
  PencilLine,
  User,
} from "lucide-react";
import Loader from "@/components/ui/Loader";
import ThemeToggle from "@/components/ThemeToggle";

interface ProfileData {
  collegeName?: string;
  year?: string;
  department?: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const { user, isLoaded } = useUser();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("/api/profile");

        if (!response.ok) {
          if (response.status === 404) {
            router.push("/profile/new");
            return;
          }
          throw new Error("Failed to fetch profile");
        }

        const data = await response.json();
        setProfile(data.profile);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" >
        <Loader />
      </div>
    );
  }

  if (
    !profile ||
    (!profile.collegeName && !profile.year && !profile.department)
  ) {
    router.push("/profile/new");
    return null;
  }

  return (
    <div className="min-h-screen px-5 py-6 md:p-10 space-y-6 max-w-6xl mx-auto">
      {/* Top header with title and back button */}
      <div className="flex items-center w-full gap-3">
        <button
          onClick={() => router.push("/")}
          className="md:hidden btn-icon cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="page-title w-full mr-10 md:mr-0 text-center">
          Your Profile
        </h1>
        <ThemeToggle/>
      </div>

      <div className="flex flex-col md:flex-row gap-6 h-full">
        {/* Left - Profile Info */}
        <div className="surface w-full md:w-1/3 rounded-panel p-8 flex justify-center items-center bg-gradient-to-b from-[#EFEBE1]/60 to-card dark:from-sunken animate-rise">
          <div className="flex flex-col items-center gap-4">
            <Image
              alt="user"
              src={user?.imageUrl ?? "/user.webp"}
              width={100}
              height={100}
              className="w-24 h-24 rounded-full object-cover ring-4 ring-card shadow-lift"
            />
            <h2 className="text-xl font-extrabold tracking-[-0.03em] capitalize text-center">{user?.fullName}</h2>
          </div>
        </div>

        {/* Right - Info Card */}
        <div className="w-full md:w-2/3 md:surface md:rounded-panel rounded-panel flex flex-col justify-between animate-rise [animation-delay:80ms]">
          <div className="surface rounded-panel md:rounded-none md:bg-transparent md:!shadow-none md:border-none p-6 md:p-8 h-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <InfoField
                label="Name"
                icon={<User className="w-5 h-5 text-muted" />}
                value={user?.fullName ?? ""}
              />
              <InfoField
                label="Email"
                icon={<Mail className="w-5 h-5 text-muted" />}
                value={user?.emailAddresses?.[0]?.emailAddress ?? ""}
              />
              <InfoField
                label="College Name"
                icon={<GraduationCap className="w-5 h-5 text-muted" />}
                value={profile.collegeName ?? ""}
              />
              <InfoField
                label="Department"
                icon={<MonitorSmartphone className="w-5 h-5 text-muted" />}
                value={profile.department ?? ""}
              />
              <InfoField
                label="Year"
                icon={<GraduationCap className="w-5 h-5 text-muted" />}
                value={profile.year ?? ""}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col md:mb-8 md:mr-8 md:flex-row justify-end gap-3 mt-5">
            <button
              onClick={() => router.push("/profile/edit")}
              className="btn-outline px-6"
            >
              <PencilLine className="w-5 h-5" />
              Edit Profile
            </button>
            <SignOutButton>
              <button className="btn-outline px-6 text-destructive hover:bg-destructive/5 hover:border-destructive/30">
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </SignOutButton>
          </div>
        </div>
      </div>
    </div>
  );
}

const InfoField = ({
  label,
  icon,
  value,
}: {
  label: string;
  icon: React.ReactNode;
  value: string;
}) => (
  <div>
    <label className="field-label">{label}</label>
    <div className="field">
      {icon}
      <input
        type="text"
        value={value}
        className="w-full bg-transparent border-none outline-none text-[15px] text-foreground placeholder:text-faint cursor-text [ placeholder:text-faint read-only:text-muted":is(select)]:cursor-pointer"
        readOnly
      />
    </div>
  </div>
);
