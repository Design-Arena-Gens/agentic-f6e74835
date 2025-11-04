"use client";

import { Circle, CheckCircle2, Clock, Flag, MoreHorizontal } from "lucide-react";

interface ContentProps {
  activeView: string;
}

const issues = [
  {
    id: "1",
    title: "Improve performance on dashboard load",
    status: "todo",
    priority: "high",
    assignee: "John Doe",
    project: "Website Redesign",
    updated: "2 hours ago",
  },
  {
    id: "2",
    title: "Add dark mode toggle to settings",
    status: "in-progress",
    priority: "medium",
    assignee: "Jane Smith",
    project: "Website Redesign",
    updated: "5 hours ago",
  },
  {
    id: "3",
    title: "Fix authentication bug on mobile",
    status: "todo",
    priority: "high",
    assignee: "You",
    project: "Mobile App",
    updated: "1 day ago",
  },
  {
    id: "4",
    title: "Update API documentation",
    status: "todo",
    priority: "low",
    assignee: "Mike Johnson",
    project: "API Development",
    updated: "2 days ago",
  },
  {
    id: "5",
    title: "Implement user profile page",
    status: "in-progress",
    priority: "medium",
    assignee: "You",
    project: "Website Redesign",
    updated: "3 hours ago",
  },
  {
    id: "6",
    title: "Setup CI/CD pipeline",
    status: "done",
    priority: "high",
    assignee: "Sarah Lee",
    project: "API Development",
    updated: "1 week ago",
  },
];

const priorityColors: Record<string, string> = {
  high: "text-red-500",
  medium: "text-yellow-500",
  low: "text-blue-500",
};

const statusIcons: Record<string, any> = {
  todo: Circle,
  "in-progress": Clock,
  done: CheckCircle2,
};

export default function Content({ activeView }: ContentProps) {
  return (
    <main className="flex-1 overflow-y-auto">
      <div className="max-w-6xl mx-auto p-6">
        {/* Issues List */}
        <div className="space-y-1">
          {issues.map((issue) => {
            const StatusIcon = statusIcons[issue.status];
            return (
              <div
                key={issue.id}
                className="group flex items-center gap-3 px-4 py-3 hover:bg-accent rounded-lg transition-colors cursor-pointer border border-transparent hover:border-border"
              >
                {/* Status Icon */}
                <StatusIcon className="w-4 h-4 text-muted-foreground flex-shrink-0" />

                {/* Priority */}
                <Flag
                  className={`w-3.5 h-3.5 flex-shrink-0 ${
                    priorityColors[issue.priority]
                  }`}
                />

                {/* Issue Title */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium truncate">
                      {issue.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">
                      {issue.project}
                    </span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">
                      {issue.assignee}
                    </span>
                  </div>
                </div>

                {/* Updated Time */}
                <span className="text-xs text-muted-foreground flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  {issue.updated}
                </span>

                {/* More Options */}
                <button className="p-1 hover:bg-muted rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {issues.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              You've completed all your tasks. Take a break or start something
              new.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
