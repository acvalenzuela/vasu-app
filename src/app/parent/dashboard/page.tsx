"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ParentDashboard() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const role = window.localStorage.getItem("vasuRole");
    if (role !== "parent") {
      router.replace("/");
    }
  }, [router]);

  return (
    <main className="dashboard-main">
      <div className="dashboard-card">
        <h1>Parent dashboard</h1>
        <p>
          This is where parents and guardians will see their child’s VASU
          information. We will later add child lists and VASU summaries here.
        </p>
      </div>
    </main>
  );
}

