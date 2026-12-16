"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Inbox, Phone, Mail, ChevronDown, X, UserPlus } from "lucide-react";

type Inquiry = {
  id: string;
  service: string;
  event_type: string | null;
  date: string | null;
  no_date: boolean;
  location: string | null;
  duration: string | null;
  message: string | null;
  name: string;
  email: string;
  phone: string;
  organization: string | null;
  budget: string | null;
  referral: string | null;
  status: string;
  notes: string | null;
  created_at: string;
};

const STATUSES = ["new", "contacted", "quote_sent", "booked", "closed", "lost"] as const;

const STATUS_LABEL: Record<string, string> = {
  new:        "New",
  contacted:  "Contacted",
  quote_sent: "Quote Sent",
  booked:     "Booked",
  closed:     "Closed",
  lost:       "Lost",
};

const STATUS_COLOR: Record<string, string> = {
  new:        "bg-blue-100 text-blue-700 border-blue-200",
  contacted:  "bg-yellow-100 text-yellow-700 border-yellow-200",
  quote_sent: "bg-purple-100 text-purple-700 border-purple-200",
  booked:     "bg-green-100 text-green-700 border-green-200",
  closed:     "bg-gray-100 text-gray-500 border-gray-200",
  lost:       "bg-red-100 text-red-500 border-red-200",
};

const DEMO: Inquiry[] = [
  { id: "demo-1", service: "Video Production", event_type: "Community Program", date: "2026-12-28", no_date: false, location: "Henderson, NC", duration: "4 hours", message: "We need coverage of our annual holiday dinner for 200+ community members.", name: "Marcus Greene", email: "mgreene@example.com", phone: "(252) 555-0191", organization: "VCRFM", budget: "$750 – $1,500", referral: "Word of mouth", status: "new", notes: null, created_at: new Date(Date.now() - 3600000).toISOString() },
  { id: "demo-2", service: "Photography", event_type: "Church / Faith Event", date: "2027-01-05", no_date: false, location: "Oxford, NC", duration: "3 hours", message: null, name: "Deanna Powell", email: "dpowell@example.com", phone: "(919) 555-0344", organization: "Mt. Calvary Baptist", budget: "Under $300", referral: "Facebook", status: "contacted", notes: "Called 12/14. Following up after the holidays.", created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: "demo-3", service: "Drone & Aerial", event_type: "Business / Corporate", date: null, no_date: true, location: "Raleigh, NC", duration: null, message: "Need aerial shots of our new warehouse facility.", name: "Kevin Tate", email: "ktate@tatelogistics.com", phone: "(919) 555-0288", organization: "Tate Logistics", budget: "$1,500 – $3,000", referral: "Google", status: "quote_sent", notes: null, created_at: new Date(Date.now() - 172800000).toISOString() },
];

function InquiryDetail({ inquiry, onClose, onStatusChange, onNotesChange }: {
  inquiry: Inquiry;
  onClose: () => void;
  onStatusChange: (id: string, status: string) => void;
  onNotesChange: (id: string, notes: string) => void;
}) {
  const [notes, setNotes] = useState(inquiry.notes ?? "");
  const [saving, setSaving] = useState(false);

  async function saveNotes() {
    setSaving(true);
    try {
      await supabase.from("inquiries").update({ notes }).eq("id", inquiry.id);
      onNotesChange(inquiry.id, notes);
    } catch { /* demo mode */ }
    setSaving(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end bg-black/30 p-4" onClick={onClose}>
      <div className="relative mt-14 w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl" style={{ maxHeight: "calc(100vh - 80px)" }} onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-4">
          <div>
            <h2 className="font-semibold text-gray-900">{inquiry.name}</h2>
            <p className="text-xs text-gray-400">{inquiry.service} · {new Date(inquiry.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Status */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-500 uppercase tracking-wider">Status</label>
            <select
              value={inquiry.status}
              onChange={(e) => onStatusChange(inquiry.id, e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-yellow-400 focus:outline-none"
            >
              {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
            </select>
          </div>

          {/* Contact info */}
          <div className="rounded-xl bg-gray-50 p-4 space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-gray-400 shrink-0" />
              <a href={`mailto:${inquiry.email}`} className="text-yellow-600 hover:underline">{inquiry.email}</a>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-gray-400 shrink-0" />
              <a href={`tel:${inquiry.phone}`} className="text-gray-700">{inquiry.phone}</a>
            </div>
            {inquiry.organization && <div className="text-sm text-gray-500 pl-6">{inquiry.organization}</div>}
          </div>

          {/* Project details */}
          <div className="space-y-2">
            {[
              ["Service",     inquiry.service],
              ["Event type",  inquiry.event_type],
              ["Date",        inquiry.no_date ? "No specific date" : inquiry.date],
              ["Location",    inquiry.location],
              ["Duration",    inquiry.duration],
              ["Budget",      inquiry.budget],
              ["Found us via",inquiry.referral],
            ].filter(([, v]) => v).map(([label, value]) => (
              <div key={label as string} className="flex gap-3 text-sm">
                <span className="w-28 shrink-0 text-gray-400">{label}</span>
                <span className="text-gray-800">{value}</span>
              </div>
            ))}
          </div>

          {/* Message */}
          {inquiry.message && (
            <div className="rounded-xl border border-gray-100 p-4">
              <p className="mb-1 text-xs font-medium text-gray-400 uppercase tracking-wider">Their Message</p>
              <p className="text-sm text-gray-700 leading-relaxed">{inquiry.message}</p>
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-500 uppercase tracking-wider">Roy&apos;s Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Add internal notes…"
              className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-yellow-400 focus:outline-none"
            />
            <button
              onClick={saveNotes}
              disabled={saving || notes === (inquiry.notes ?? "")}
              className="mt-2 rounded-lg bg-black px-4 py-1.5 text-xs font-medium text-white disabled:opacity-40 hover:bg-gray-800 transition-colors"
            >
              {saving ? "Saving…" : "Save Notes"}
            </button>
          </div>

          {/* Quick actions */}
          <div className="flex gap-2 pt-2 border-t border-gray-100">
            <a
              href={`mailto:${inquiry.email}?subject=Re: Your 2 Kings Media Request`}
              className="flex-1 rounded-lg border border-gray-200 py-2 text-center text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Reply via Email
            </a>
            <a
              href={`tel:${inquiry.phone}`}
              className="flex-1 rounded-lg bg-black py-2 text-center text-sm font-medium text-white hover:bg-gray-800 transition-colors"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Inquiry | null>(null);

  async function load() {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("inquiries")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      setInquiries((data as Inquiry[]).length ? (data as Inquiry[]) : DEMO);
    } catch {
      setInquiries(DEMO);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function updateStatus(id: string, status: string) {
    setInquiries((prev) => prev.map((i) => i.id === id ? { ...i, status } : i));
    if (selected?.id === id) setSelected((s) => s ? { ...s, status } : s);
    try { await supabase.from("inquiries").update({ status }).eq("id", id); } catch { /* demo */ }
  }

  function updateNotes(id: string, notes: string) {
    setInquiries((prev) => prev.map((i) => i.id === id ? { ...i, notes } : i));
  }

  const filtered = inquiries.filter((i) => {
    const matchStatus = filterStatus === "all" || i.status === filterStatus;
    const q = search.toLowerCase();
    const matchSearch = !q || i.name.toLowerCase().includes(q) || i.email.toLowerCase().includes(q) || i.service.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const counts = STATUSES.reduce((acc, s) => ({ ...acc, [s]: inquiries.filter((i) => i.status === s).length }), {} as Record<string, number>);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Inquiries</h1>
          <p className="text-sm text-gray-500">{inquiries.length} total · {counts.new ?? 0} new</p>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, email, service…"
          className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:border-yellow-400 focus:outline-none w-56"
        />
        <div className="flex gap-1.5 flex-wrap">
          {["all", ...STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                filterStatus === s
                  ? "border-yellow-400 bg-yellow-50 text-yellow-700"
                  : "border-gray-200 text-gray-500 hover:border-gray-300"
              }`}
            >
              {s === "all" ? "All" : STATUS_LABEL[s]}
              {s !== "all" && counts[s] ? ` (${counts[s]})` : ""}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {loading ? (
          <div className="py-16 text-center text-sm text-gray-400">Loading…</div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <Inbox className="mx-auto mb-3 h-10 w-10 text-gray-200" />
            <p className="text-sm text-gray-400">No inquiries found.</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Name</th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 sm:table-cell">Service</th>
                <th className="hidden px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 md:table-cell">Date</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((inq) => (
                <tr
                  key={inq.id}
                  onClick={() => setSelected(inq)}
                  className="cursor-pointer transition-colors hover:bg-yellow-50/40"
                >
                  <td className="px-4 py-3.5">
                    <div className="text-sm font-medium text-gray-900">{inq.name}</div>
                    <div className="text-xs text-gray-400">{inq.email}</div>
                  </td>
                  <td className="hidden px-4 py-3.5 sm:table-cell">
                    <span className="text-sm text-gray-700">{inq.service}</span>
                  </td>
                  <td className="hidden px-4 py-3.5 md:table-cell">
                    <span className="text-sm text-gray-500">
                      {inq.no_date ? "Flexible" : inq.date ? new Date(inq.date + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_COLOR[inq.status] ?? "bg-gray-100 text-gray-500 border-gray-200"}`}>
                      {STATUS_LABEL[inq.status] ?? inq.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-gray-400">
                    {new Date(inq.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Detail panel */}
      {selected && (
        <InquiryDetail
          inquiry={selected}
          onClose={() => setSelected(null)}
          onStatusChange={updateStatus}
          onNotesChange={updateNotes}
        />
      )}
    </div>
  );
}
