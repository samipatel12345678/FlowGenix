"use client";

import { useState } from "react";
import { ThemeProvider } from "@/lib/theme-provider";
import TopBar from "@/components/dashboard/TopBar";
import Sidebar from "@/components/dashboard/Sidebar";
import TaskBoards from "@/components/dashboard/TaskBoards";
import CalendarView from "@/components/dashboard/CalendarView";
import TaskDetailModal from "@/components/dashboard/TaskDetailModal";
import AISubtaskModal from "@/components/dashboard/AISubtaskModal";
import ExportShareModal from "@/components/dashboard/ExportShareModal";
import SettingsModal from "@/components/dashboard/SettingsModal";

export default function Dashboard() {
  const [currentView, setCurrentView] = useState<"boards" | "calendar">(
    "boards"
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showAIModal, setShowAIModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showCalendarView, setCurrentDate] = useState(new Date(2025, 0, 1));

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-slate-900 dark:to-indigo-950">
        <TopBar
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onShowSettings={() => setShowSettingsModal(true)}
          onMenuClick={() => {
            // Optional: handle menu click if needed
            console.log("Menu clicked");
          }}
          onAIClick={() => {
            setShowAIModal(true);
          }}
          onExportClick={() => {
            setShowExportModal(true);
          }}
        />

        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)} // You may handle this based on how your UI closes the sidebar
          currentView={currentView}
          onViewChange={setCurrentView}
          onOpenSettings={() => setShowSettingsModal(true)} // Hook up your settings modal
        />

        {selectedTask && (
          <TaskDetailModal
            task={selectedTask}
            isOpen={!!selectedTask}
            onClose={() => setSelectedTask(null)}
          />
        )}

        <AISubtaskModal
          isOpen={showAIModal}
          onClose={() => setShowAIModal(false)}
        />

        <ExportShareModal
          isOpen={showExportModal}
          onClose={() => setShowExportModal(false)}
        />

        <CalendarView
  currentDate={showCalendarView}
  setCurrentDate={setCurrentDate}
  onTaskClick={(taskId) => {
    console.log("Task clicked:", taskId);

  }}
/>

        <SettingsModal
          isOpen={showSettingsModal}
          onClose={() => setShowSettingsModal(false)}
        />
      </div>
    </ThemeProvider>
  );
}
