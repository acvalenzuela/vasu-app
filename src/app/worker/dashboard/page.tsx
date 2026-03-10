"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function WorkerDashboard() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const role = window.localStorage.getItem("vasuRole");
    if (role !== "worker") {
      router.replace("/");
    }
  }, [router]);

  return (
    <main className="dashboard-main">
      <div className="dashboard-card">
        <h1>Worker dashboard</h1>
        <p>
          This is where daycare staff will see children and VASU plans. We will
          later add lists of children, VASU forms, and daily notes here.
        </p>
      </div>
    </main>
  );
}

