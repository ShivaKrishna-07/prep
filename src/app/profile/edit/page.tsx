"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useUser } from "@clerk/nextjs";
import { ArrowLeft, GraduationCap, Mail, MonitorSmartphone, User } from "lucide-react";
import Loader from "@/components/ui/Loader";

interface ProfileData {
  collegeName?: string;
  year?: string;
  department?: string;
}

export default function EditProfilePage() {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  
  const [formData, setFormData] = useState({
    collegeName: "Vignana Bharathi Institute of technology",
    collegeOther: "",
    year: "1st year",
    department: "CSE"
  });
  
  const [isOtherCollege, setIsOtherCollege] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("/api/profile");
        
        if (!response.ok) {
          throw new Error("Failed to fetch profile");
        }
        
        const data = await response.json();
        const profile = data.profile;
        
        // Check if the college is one of our options or "other"
        const isOther = profile.collegeName !== "Vignana Bharathi Institute of technology";
        
        setFormData({
          collegeName: isOther ? "other" : profile.collegeName || "Vignana Bharathi Institute of technology",
          collegeOther: isOther ? profile.collegeName || "" : "",
          year: profile.year || "1st year",
          department: profile.department || "CSE"
        });
        
        setIsOtherCollege(isOther);
      } catch (err) {
        setError("Error loading profile data");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    if (isLoaded) {
      fetchProfile();
    }
  }, [isLoaded]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name === "collegeName" && value === "other") {
      setIsOtherCollege(true);
      setFormData(prev => ({ ...prev, [name]: value }));
    } else if (name === "collegeName" && value !== "other") {
      setIsOtherCollege(false);
      setFormData(prev => ({ ...prev, [name]: value, collegeOther: "" }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      // Determine the actual college name to save
      const collegeNameToSave = formData.collegeName === "other" ? formData.collegeOther : formData.collegeName;
      
      if (formData.collegeName === "other" && !formData.collegeOther.trim()) {
        throw new Error("Please enter your college name");
      }
      
      const response = await fetch('/api/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          collegeName: collegeNameToSave,
          year: formData.year,
          department: formData.department
        })
      });
      
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Something went wrong');
      }
      
      router.push('/profile');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update profile');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  if (!isLoaded || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="min-h-screen px-5 py-6 md:p-10 space-y-6 max-w-6xl mx-auto">
      {/* Top header with title and back button */}
      <div className="flex items-center w-full gap-3">
        <button
          onClick={() => router.push("/profile")}
          className="md:hidden btn-icon cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="page-title w-full mr-10 md:mr-0 text-center">
          Edit Your Profile
        </h1>
      </div>

      {error && (
        <div className="rounded-card border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm font-medium text-destructive animate-rise" role="alert">
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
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
                  readOnly={true}
                />
                <InfoField
                  label="Email"
                  icon={<Mail className="w-5 h-5 text-muted" />}
                  value={user?.emailAddresses?.[0]?.emailAddress ?? ""}
                  readOnly={true}
                />
                
                <div>
                  <label className="field-label">College Name</label>
                  <div className="field">
                    <GraduationCap className="w-5 h-5 text-muted" />
                    <select
                      name="collegeName"
                      value={formData.collegeName}
                      onChange={handleChange}
                      className="w-full bg-transparent border-none outline-none text-[15px] text-foreground placeholder:text-faint cursor-text [ placeholder:text-faint read-only:text-muted":is(select)]:cursor-pointer"
                    >
                      <option value="Vignana Bharathi Institute of technology">Vignana Bharathi Institute of technology</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                
                {isOtherCollege && (
                  <div>
                    <label className="field-label">Other College Name</label>
                    <div className="field">
                      <GraduationCap className="w-5 h-5 text-muted" />
                      <input
                        type="text"
                        name="collegeOther"
                        value={formData.collegeOther}
                        onChange={handleChange}
                        placeholder="Enter your college name"
                        className="w-full bg-transparent border-none outline-none text-[15px] text-foreground placeholder:text-faint cursor-text [ placeholder:text-faint read-only:text-muted":is(select)]:cursor-pointer"
                        required={isOtherCollege}
                      />
                    </div>
                  </div>
                )}
                
                <div>
                  <label className="field-label">Department</label>
                  <div className="field">
                    <MonitorSmartphone className="w-5 h-5 text-muted" />
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className="w-full bg-transparent border-none outline-none text-[15px] text-foreground placeholder:text-faint cursor-text [ placeholder:text-faint read-only:text-muted":is(select)]:cursor-pointer"
                    >
                      <option value="CSE">CSE</option>
                      <option value="IT">IT</option>
                      <option value="CSD">CSD</option>
                      <option value="CSM">CSM</option>
                      <option value="CSC">CSC</option>
                      <option value="Civil">Civil</option>
                      <option value="Mechanical">Mechanical</option>
                      <option value="ECE">ECE</option>
                      <option value="EEE">EEE</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="field-label">Year</label>
                  <div className="field">
                    <GraduationCap className="w-5 h-5 text-muted" />
                    <select
                      name="year"
                      value={formData.year}
                      onChange={handleChange}
                      className="w-full bg-transparent border-none outline-none text-[15px] text-foreground placeholder:text-faint cursor-text [ placeholder:text-faint read-only:text-muted":is(select)]:cursor-pointer"
                    >
                      <option value="1st year">1st year</option>
                      <option value="2nd year">2nd year</option>
                      <option value="3rd year">3rd year</option>
                      <option value="4th year">4th year</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 mt-5 md:mb-8 md:mr-8">
              <button
                type="button"
                onClick={() => router.push('/profile')}
                className="btn-outline px-6"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-ink px-6"
              >
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

const InfoField = ({
  label,
  icon,
  value,
  readOnly = false,
}: {
  label: string;
  icon: React.ReactNode;
  value: string;
  readOnly?: boolean;
}) => (
  <div>
    <label className="field-label">{label}</label>
    <div className="field">
      {icon}
      <input
        type="text"
        value={value}
        className="w-full bg-transparent border-none outline-none text-[15px] text-foreground placeholder:text-faint cursor-text [ placeholder:text-faint read-only:text-muted":is(select)]:cursor-pointer"
        readOnly={readOnly}
      />
    </div>
  </div>
);