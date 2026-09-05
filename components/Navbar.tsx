"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [role, setRole] = useState("");
  const router = useRouter();

  useEffect(() => {
    setRole(localStorage.getItem("role") || "");
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    router.push("/login");
  }

  if (!role) return null;

  return (
    <nav className="bg-white border-b px-8 py-3 flex items-center justify-between">
      <div className="flex gap-6 items-center">
        <span className="font-semibold">SLA Desk</span>
        <Link href="/dashboard" className="text-sm text-gray-600 hover:text-black">
          Dashboard
        </Link>
        {role === "admin" && (
          <Link href="/admin" className="text-sm text-gray-600 hover:text-black">
            Admin Panel
          </Link>
        )}
      </div>
      <Button variant="outline" size="sm" onClick={handleLogout}>
        Log out
      </Button>
    </nav>
  );
}