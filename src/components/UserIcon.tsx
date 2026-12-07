"use client";
import { useUser } from "@clerk/nextjs";
import Image from "next/image";
import { useRouter } from "next/navigation";

const UserIcon = () => {
  const { user } = useUser();
  const router = useRouter();

  if (!user) return <p onClick={() => router.push('/sign-up')} className="btn-ink h-9 px-4 cursor-pointer select-none">Login/Signup</p>;

  return (
    <div className="relative">
      <button
        onClick={() => router.push("/profile")}
        className="rounded-full flex items-center cursor-pointer ring-1 ring-line ring-offset-2 ring-offset-background transition-[transform,box-shadow] duration-200 ease-spring hover:ring-foreground/25 hover:shadow-hover active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
      >
        {user?.imageUrl ? (
          <Image
            width={100}
            height={100}
            src={user.imageUrl}
            alt="User"
            className="rounded-full w-8 h-8 object-cover"
          />
        ) : (
          <div className="rounded-full bg-sunken border border-line w-8 h-8"></div>
        )}
      </button>
    </div>
  );
};

export default UserIcon;
