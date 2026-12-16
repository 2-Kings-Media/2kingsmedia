"use client";

import { Users } from "lucide-react";

export default function ClientsPage() {
  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900">Clients</h1>
      <p className="text-sm text-gray-500">Client contact database</p>

      <div className="mt-6 rounded-xl border border-gray-200 bg-white py-24 text-center">
        <Users className="h-10 w-10 text-gray-200 mx-auto mb-3" />
        <h2 className="text-sm font-semibold text-gray-500">Coming Soon</h2>
        <p className="text-sm text-gray-400 max-w-sm mx-auto mt-1">
          Client records will appear here. When you book a job from an inquiry, you can convert it to a client profile.
        </p>
      </div>
    </div>
  );
}
