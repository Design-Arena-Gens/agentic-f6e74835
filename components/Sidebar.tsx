"use client";

import {
  Inbox,
  CheckCircle2,
  Calendar,
  Users,
  FolderKanban,
  Settings,
  ChevronLeft,
  Plus,
  Search,
  Hash,
} from "lucide-react";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  activeView: string;
  onViewChange: (view: string) => void;
}

const menuItems = [
  { id: "inbox", icon: Inbox, label: "Inbox", count: 12 },
  { id: "my-issues", icon: CheckCircle2, label: "My Issues", count: 8 },
  { id: "upcoming", icon: Calendar, label: "Upcoming" },
  { id: "team", icon: Users, label: "Team" },
];

const projects = [
  { id: "project-1", name: "Website Redesign", color: "bg-purple-500" },
  { id: "project-2", name: "Mobile App", color: "bg-blue-500" },
  { id: "project-3", name: "API Development", color: "bg-green-500" },
];

export default function Sidebar({
  collapsed,
  onToggle,
  activeView,
  onViewChange,
}: SidebarProps) {
  return (
    <div
      className={`${
        collapsed ? "w-16" : "w-64"
      } bg-secondary border-r border-border flex flex-col transition-all duration-300 ease-in-out`}
    >
      {/* Header */}
      <div className="h-14 flex items-center justify-between px-4 border-b border-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-primary rounded-md flex items-center justify-center text-white text-sm font-semibold">
              A
            </div>
            <span className="text-sm font-semibold">Acme Inc</span>
          </div>
        )}
        <button
          onClick={onToggle}
          className="p-1.5 hover:bg-accent rounded-md transition-colors"
        >
          <ChevronLeft
            className={`w-4 h-4 transition-transform duration-300 ${
              collapsed ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Search */}
      <div className="px-3 py-3 border-b border-border">
        {collapsed ? (
          <button className="w-full p-2 hover:bg-accent rounded-md transition-colors flex items-center justify-center">
            <Search className="w-4 h-4 text-muted-foreground" />
          </button>
        ) : (
          <button className="w-full px-3 py-2 bg-accent hover:bg-muted rounded-md transition-colors flex items-center gap-2 text-left">
            <Search className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Search...</span>
            <kbd className="ml-auto px-1.5 py-0.5 text-xs bg-background rounded border border-border">
              ⌘K
            </kbd>
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2">
        {/* Main Menu */}
        <div className="px-2 mb-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-2 py-1.5 rounded-md mb-0.5 transition-colors ${
                activeView === item.id
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && (
                <>
                  <span className="text-sm flex-1 text-left">{item.label}</span>
                  {item.count !== undefined && (
                    <span className="text-xs text-muted-foreground">
                      {item.count}
                    </span>
                  )}
                </>
              )}
            </button>
          ))}
        </div>

        {/* Projects */}
        {!collapsed && (
          <div className="px-2">
            <div className="flex items-center justify-between px-2 py-1.5 mb-1">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Projects
              </span>
              <button className="p-0.5 hover:bg-accent rounded transition-colors">
                <Plus className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
            </div>
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => onViewChange(project.id)}
                className={`w-full flex items-center gap-3 px-2 py-1.5 rounded-md mb-0.5 transition-colors ${
                  activeView === project.id
                    ? "bg-accent text-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <div className={`w-3 h-3 rounded-sm ${project.color}`} />
                <span className="text-sm flex-1 text-left">{project.name}</span>
                <Hash className="w-3 h-3" />
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Footer */}
      <div className="p-2 border-t border-border">
        <button
          className={`w-full flex items-center gap-3 px-2 py-1.5 rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <Settings className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span className="text-sm">Settings</span>}
        </button>
      </div>
    </div>
  );
}
