"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Inbox, Users, FolderOpen, Receipt, TrendingUp, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";

type Stats = {
  newInquiries: number;
  totalClients: number;
  activeProjects: number;
  pendingQuotes: number;
};

type RecentInquiry = {
  id: string;
  name: string;
  service: string;
  status: string;
  created_at: string;
};

const STATUS_COLORS: Record<string, string> = {
  new:         "bg-blue-100 text-blue-700",
  contacted:   "bg-yellow-100 text-yellow-700",
  quote_sent:  "bg-purple-100 text-purple-700",
  booked:      "bg-green-100 text-green-700",
  closed:      "bg-gray-100 text-gray-500",
  lost:        "bg-red-100 text-red-500",
};

const STATUS_LABELS: Record<string, string> = {
  new:        "New",
  contacted:  "Contacted",
  quote_sent: "Quote Sent",
  booked:     "Booked",
  closed:     "Closed",
  lost:       "Lost",
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ newInquiries: 0, totalClients: 0, activeProjects: 0, pendingQuotes: 0 });
  const [recent, setRecent] = useState<RecentInquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [inqRes, clientRes, projRes, quoteRes, recentRes] = await Promise.all([
          supabase.from("inquiries").select("id", { count: "exact" }).eq("status", "new"),
          supabase.from("clients").select("id", { count: "exact" }),
          supabase.from("projects").select("id", { count: "exact" }).in("status", ["booked", "in_progress"]),
          supabase.from("quotes").select("id", { count: "exact" }).eq("status", "sent"),
          supabase.from("inquiries").select("id,name,service,status,created_at").order("created_at", { ascending: false }).limit(6),
        ]);
        setStats({
          newInquiries:  inqRes.count ?? 0,
          totalClients:  clientRes.count ?? 0,
          activeProjects: projRes.count ?? 0,
          pendingQuotes: quoteRes.count ?? 0,
        });
        setRecent((recentRes.data ?? []) as RecentInquiry[]);
      } catch {
        // Supabase not configured yet — show zeros
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const statCards = [
    { label: "New Inquiries",    value: stats.newInquiries,   icon: Inbox,       href: "/admin/inquiries?status=new", color: "text-blue-600",   bg: "bg-blue-50"   },
    { label: "Total Clients",    value: stats.totalClients,   icon: Users,       href: "/admin/clients",              color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Active Projects",  value: stats.activeProjects, icon: FolderOpen,  href: "/admin/projects",             color: "text-green-600",  bg: "bg-green-50"  },
    { label: "Quotes Out",       value: stats.pendingQuotes,  icon: Receipt,     href: "/admin/quotes?status=sent",   color: "text-yellow-600", bg: "bg-yellow-50" },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500">Welcome back, Roy.</p>
      </div>

      {/* Stats */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon, href, color, bg }) => (
          <Link key={label} href={href} className="rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-sm">
            <div className={`mb-3 inline-flex rounded-lg p-2 ${bg}`}>
              <Icon className={`h-5 w-5 ${color}`} />
            </div>
            <div className="text-2xl font-bold text-gray-900">{loading ? "—" : value}</div>
            <div className="mt-0.5 text-xs text-gray-500">{label}</div>
          </Link>
        ))}
      </div>

      {/* Recent inquiries */}
      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2 className="text-sm font-semibold text-gray-900">Recent Inquiries</h2>
          <Link href="/admin/inquiries" className="text-xs text-yellow-600 hover:text-yellow-700 font-medium">
            View all →
          </Link>
        </div>
        {loading ? (
          <div className="px-5 py-10 text-center text-sm text-gray-400">Loading…</div>
        ) : recent.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <AlertCircle className="mx-auto mb-2 h-8 w-8 text-gray-200" />
            <p className="text-sm text-gray-400">No inquiries yet. They'll appear here when someone submits the contact form.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {recent.map((r) => (
              <Link key={r.id} href={`/admin/inquiries`} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50/60 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">{r.name}</div>
                  <div className="text-xs text-gray-400">{r.service}</div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_COLORS[r.status] ?? "bg-gray-100 text-gray-500"}`}>
                    {STATUS_LABELS[r.status] ?? r.status}
                  </span>
                  <span className="text-xs text-gray-300">
                    {new Date(r.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Quick links */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { icon: TrendingUp,   label: "Convert inquiry to client",  desc: "Inquiries → Clients", href: "/admin/inquiries" },
          { icon: Receipt,      label: "Create a quote",             desc: "Quotes → New",        href: "/admin/quotes" },
          { icon: CheckCircle,  label: "Mark project delivered",     desc: "Projects → Active",   href: "/admin/projects" },
          { icon: Clock,        label: "Review pending contracts",   desc: "Contracts",           href: "/admin/contracts" },
        ].map(({ icon: Icon, label, desc, href }) => (
          <Link key={label} href={href} className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5 hover:border-yellow-300 hover:shadow-sm transition-all">
            <Icon className="h-5 w-5 shrink-0 text-gray-400" />
            <div>
              <div className="text-sm font-medium text-gray-800">{label}</div>
              <div className="text-xs text-gray-400">{desc}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
