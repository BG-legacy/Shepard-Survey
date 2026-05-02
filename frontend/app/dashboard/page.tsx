"use client";

import { useState } from "react";
import { Dashboard } from "@/components/dashboard/Dashboard";
import { PasswordGate } from "@/components/dashboard/PasswordGate";

export default function DashboardPage() {
  const [password, setPassword] = useState<string | null>(null);

  if (!password) {
    return <PasswordGate onUnlock={(p) => setPassword(p)} />;
  }

  return <Dashboard password={password} onLockOut={() => setPassword(null)} />;
}
