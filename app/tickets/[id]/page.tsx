"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";

type Comment = {
  id: number;
  ticketId: number;
  authorId: number;
  body: string;
  isInternal: boolean;
};

type StatusHistoryEntry = {
  id: number;
  ticketId: number;
  oldStatus: string;
  newStatus: string;
  changedBy: number;
};

export default function TicketDetailPage() {
  const params = useParams();
  const ticketId = params.id;
  const router = useRouter();

  const [role, setRole] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  const [history, setHistory] = useState<StatusHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");

    if (!token) {
      router.push("/login");
      return;
    }

    setRole(storedRole || "");

    Promise.all([
      fetch("http://localhost:8080/api/comments", {
        headers: { Authorization: `Bearer ${token}` },
      }).then((res) => res.json()),
      fetch("http://localhost:8080/api/status-history", {
        headers: { Authorization: `Bearer ${token}` },
      }).then((res) => res.json()),
    ]).then(([allComments, allHistory]) => {
      setComments(allComments.filter((c: Comment) => c.ticketId === Number(ticketId)));
      setHistory(allHistory.filter((h: StatusHistoryEntry) => h.ticketId === Number(ticketId)));
      setLoading(false);
    });
  }, [ticketId, router]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-50 p-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="text-2xl font-bold">Ticket #{ticketId}</h1>

          {loading ? (
            <p className="text-gray-400">Loading...</p>
          ) : (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Status History</CardTitle>
                  <CardDescription>How this ticket has changed over time</CardDescription>
                </CardHeader>
                <CardContent>
                  {history.length === 0 ? (
                    <p className="text-sm text-gray-400">No status changes yet.</p>
                  ) : (
                    <ul className="space-y-2">
                      {history.map((h) => (
                        <li key={h.id} className="text-sm border-l-2 border-gray-200 pl-3">
                          Changed from <strong>{h.oldStatus}</strong> to <strong>{h.newStatus}</strong>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Comments</CardTitle>
                </CardHeader>
                <CardContent>
                  {comments.length === 0 ? (
                    <p className="text-sm text-gray-400">No comments yet.</p>
                  ) : (
                    <ul className="space-y-3">
                      {comments
                        .filter((c) => role !== "customer" || !c.isInternal)
                        .map((c) => (
                          <li
                            key={c.id}
                            className={`text-sm p-3 rounded-md ${
                              c.isInternal ? "bg-yellow-50 border border-yellow-200" : "bg-gray-50 border border-gray-200"
                            }`}
                          >
                            {c.isInternal && (
                              <span className="text-xs font-semibold text-yellow-700 block mb-1">
                                Internal note
                              </span>
                            )}
                            {c.body}
                          </li>
                        ))}
                    </ul>
                  )}
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </>
  );
}