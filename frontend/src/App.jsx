"use client";

import { Dashboard } from "./components/Dashboard/Dashboard";
import { NotificationProvider } from "./contexts/NotificationContext";
import "./index.css";

export default function App() {
  return (
    <NotificationProvider>
      <div className="App">
          <Dashboard />
      </div>
    </NotificationProvider>
  );
}
