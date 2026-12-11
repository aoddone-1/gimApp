import { useState, useEffect } from "react";
import { TabType } from "./types";
import { initSeedData } from "./store";
import WorkoutPage from "./pages/WorkoutPage";
import ProgressPage from "./pages/ProgressPage";
import HistoryPage from "./pages/HistoryPage";
import SettingsPage from "./pages/SettingsPage";
import ExerciseDetailPage from "./pages/ExerciseDetailPage";
import BottomNav from "./components/BottomNav";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>("workout");
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null);

  useEffect(() => {
    initSeedData();
  }, []);

  const handleExerciseSelect = (exerciseId: string) => {
    setSelectedExerciseId(exerciseId);
  };

  const handleBackFromDetail = () => {
    setSelectedExerciseId(null);
  };

  if (selectedExerciseId) {
    return (
      <ExerciseDetailPage
        exerciseId={selectedExerciseId}
        onBack={handleBackFromDetail}
      />
    );
  }

  return (
    <div className="page-container">
      <div className="page-content">
        {activeTab === "workout" && <WorkoutPage />}
        {activeTab === "progress" && <ProgressPage onExerciseSelect={handleExerciseSelect} />}
        {activeTab === "history" && <HistoryPage />}
        {activeTab === "settings" && <SettingsPage />}
      </div>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
