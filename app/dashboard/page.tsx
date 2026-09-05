"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navbar from "@/components/Navbar";

type Ticket = {
  id: number;
  title: string;
  description: string;
  category: string;
  priority: string;
  status: string;
  customerId: number;
  slaDueAt: string | null;
};

const priorityColors: Record<string, string> = {
  urgent: "bg-red-100 text-red-700 border-red-200",
  high: "bg-orange-100 text-orange-700 border-orange-200",
  medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
  low: "bg-green-100 text-green-700 border-green-200",
};

const statusColors: Record<string, string> = {
  open: "bg-blue-100 text-blue-700 border-blue-200",
  pending: "bg-purple-100 text-purple-700 border-purple-200",
  resolved: "bg-green-100 text-green-700 border-green-200",
  closed: "bg-gray-100 text-gray-700 border-gray-200",
};

const nextStatusOptions: Record<string, string[]> = {
  open: ["pending", "resolved"],
  pending: ["open", "resolved"],
  resolved: ["closed", "open"],
  closed: ["open"],
};

export default function DashboardPage() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");

  const router = useRouter();

  function loadTickets(token: string) {
    fetch("http://localhost:8080/api/tickets", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setTickets(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedName = localStorage.getItem("name");
    const storedRole = localStorage.getItem("role");

    if (!token) {
      router.push("/login");
      return;
    }

    setName(storedName || "");
    setRole(storedRole || "");
    loadTickets(token);
  }, [router]);

  async function handleCreateTicket(e: React.FormEvent) {
    e.preventDefault();
    if (!priority) {
      alert("Please select a priority");
      return;
    }
    setSubmitting(true);
    const token = localStorage.getItem("token");

    try {
      const response = await fetch("http://localhost:8080/api/tickets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          category,
          priority,
          status: "open",
        }),
      });

      if (response.ok) {
        setTitle("");
        setDescription("");
        setCategory("");
        setPriority("");
        setDialogOpen(false);
        if (token) loadTickets(token);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleStatusChange(ticketId: number, newStatus: string) {
    const token = localStorage.getItem("token");

    const response = await fetch(`http://localhost:8080/api/tickets/${ticketId}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: newStatus }),
    });

    const message = await response.text();

    if (token) loadTickets(token);
    alert(message);
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-50 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">Welcome, {name}</h1>
              <p className="text-gray-500 capitalize">{role} dashboard</p>
            </div>

            {role === "customer" && (
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger className="inline-flex items-center justify-center rounded-md bg-black text-white text-sm font-medium px-4 py-2 hover:bg-gray-800 transition-colors">
                  + New Ticket
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create a new ticket</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleCreateTicket} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Title</Label>
                      <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Input id="category" value={category} onChange={(e) => setCategory(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                      <Label>Priority</Label>
                      <Select value={priority} onValueChange={(value) => setPriority(value ?? "")}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button type="submit" className="w-full" disabled={submitting}>
                      {submitting ? "Creating..." : "Create Ticket"}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            )}
          </div>

          {loading ? (
            <p className="text-gray-400">Loading tickets...</p>
          ) : tickets.length === 0 ? (
            <p className="text-gray-400">No tickets found.</p>
          ) : (
            <div className="grid gap-4">
              {tickets.map((ticket) => (
                <Link key={ticket.id} href={`/tickets/${ticket.id}`}>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{ticket.title}</CardTitle>
                        <div className="flex gap-2">
                          <span className={`text-xs px-2 py-1 rounded-full border ${priorityColors[ticket.priority]}`}>
                            {ticket.priority}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full border ${statusColors[ticket.status]}`}>
                            {ticket.status}
                          </span>
                        </div>
                      </div>
                      <CardDescription>{ticket.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-400">
                        Category: {ticket.category}
                        {ticket.slaDueAt && <> · SLA due: {new Date(ticket.slaDueAt).toLocaleString()}</>}
                      </p>
                      {(role === "agent" || role === "admin") && (
                        <div className="flex gap-2 mt-3">
                          {nextStatusOptions[ticket.status]?.map((nextStatus) => (
                            <button
                              key={nextStatus}
                              onClick={(e) => {
                                e.preventDefault();
                                handleStatusChange(ticket.id, nextStatus);
                              }}
                              className="text-xs px-3 py-1 rounded-md border border-gray-300 hover:bg-gray-100 transition-colors capitalize"
                            >
                              Mark as {nextStatus}
                            </button>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}