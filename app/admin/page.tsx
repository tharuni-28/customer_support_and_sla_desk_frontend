"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminPage() {
  const [role, setRole] = useState("");
  const [teamName, setTeamName] = useState("");
  const [priority, setPriority] = useState("");
  const [hours, setHours] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");

    if (!token) {
      router.push("/login");
      return;
    }

    if (storedRole !== "admin") {
      router.push("/dashboard");
      return;
    }

    setRole(storedRole);
  }, [router]);

  async function handleCreateTeam(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem("token");
    setMessage("");

    const response = await fetch("http://localhost:8080/api/teams", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name: teamName }),
    });

    const text = await response.text();
    setMessage(text);
    setTeamName("");
  }

  async function handleCreatePolicy(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem("token");
    setMessage("");

    const response = await fetch("http://localhost:8080/api/sla-policies", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ priority, resolutionHours: Number(hours) }),
    });

    const text = await response.text();
    setMessage(text);
    setPriority("");
    setHours("");
  }

  if (role !== "admin") return null;

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold">Admin Panel</h1>

        {message && (
          <p className="text-sm bg-blue-50 text-blue-700 border border-blue-200 rounded-md px-4 py-2">
            {message}
          </p>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Create Team</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateTeam} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="teamName">Team Name</Label>
                <Input id="teamName" value={teamName} onChange={(e) => setTeamName(e.target.value)} required />
              </div>
              <Button type="submit">Create Team</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Create SLA Policy</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreatePolicy} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="priority">Priority (low/medium/high/urgent)</Label>
                <Input id="priority" value={priority} onChange={(e) => setPriority(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hours">Resolution Hours</Label>
                <Input id="hours" type="number" value={hours} onChange={(e) => setHours(e.target.value)} required />
              </div>
              <Button type="submit">Create Policy</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}