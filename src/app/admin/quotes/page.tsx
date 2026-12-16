"use client";

import { Receipt } from "lucide-react";

export default function QuotesPage() {
  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900">Quotes</h1>
      <p className="text-sm text-gray-500">Sent quotes and their status</p>

      <div className="mt-6 rounded-xl border border-gray-200 bg-white py-24 text-center">
        <Receipt className="h-10 w-10 text-gray-200 mx-auto mb-3" />
        <h2 className="text-sm font-semibold text-gray-500">Coming Soon</h2>
        <p className="text-sm text-gray-400 max-w-sm mx-auto mt-1">
          Quotes you send to clients will be tracked here — amount, status, and response.
        </p>
      </div>
    </div>
  );
}
