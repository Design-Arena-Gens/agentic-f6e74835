"use client";

import { Bell, Plus, User } from "lucide-react";

export default function Header() {
  return (
    <header className="h-14 border-b border-border flex items-center justify-between px-6 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold">Inbox</h1>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 text-xs font-medium bg-accent hover:bg-muted rounded-md transition-colors">
            All
          </button>
          <button className="px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-accent rounded-md transition-colors">
            Unread
          </button>
          <button className="px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-accent rounded-md transition-colors">
            Archived
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="px-4 py-1.5 text-sm font-medium bg-primary hover:bg-primary/90 text-primary-foreground rounded-md transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Issue
        </button>
        <button className="p-2 hover:bg-accent rounded-md transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
        </button>
        <button className="p-2 hover:bg-accent rounded-md transition-colors">
          <User className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
