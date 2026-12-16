"use client";

import { FolderOpen } from "lucide-react";

export default function ProjectsPage() {
  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900">Projects</h1>
      <p className="text-sm text-gray-500">Active and past shoots</p>

      <div className="mt-6 rounded-xl border border-gray-200 bg-white py-24 text-center">
        <FolderOpen className="h-10 w-10 text-gray-200 mx-auto mb-3" />
        <h2 className="text-sm font-semibold text-gray-500">Coming Soon</h2>
        <p className="text-sm text-gray-400 max-w-sm mx-auto mt-1">
          Upcoming shoots will appear here by date — service, location, client, and status.
        </p>
      </div>
    </div>
  );
}
