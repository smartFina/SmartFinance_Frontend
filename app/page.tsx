"use client";

import React, { useState } from "react";
import MonthlyChart from "@/components/charts/MonthlyChart";
import CategoryPie from "@/components/charts/CategoryPie";
import FileUpload from "@/components/layout/FileUpload";
import AnalyzeButton from "@/components/layout/AnalyzeButton";
import InsightCard from "@/components/layout/InsightCard";

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [insight, setInsight] = useState<string>("");

  const NEXT_PULBIC_FAST_API_URL = process.env.NEXT_PUBLIC_FAST_API_URL;

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${NEXT_PULBIC_FAST_API_URL}api/upload`, {
      method: "POST",
      body: formData,
    });
    const json = await res.json();
    alert(json.message || "업로드 완료!");
  };

  const handleAnalyze = async () => {
    const res = await fetch(`${NEXT_PULBIC_FAST_API_URL}api/analyze`);
    const json = await res.json();
    setData(json);

    const insightRes = await fetch(`${NEXT_PULBIC_FAST_API_URL}api/insights`);
    const insightJson = await insightRes.json();
    setInsight(insightJson.insight || "AI 인사이트를 불러올 수 없습니다.");
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-center">💰 SmartFinance Dashboard</h1>

        <div className="flex items-center justify-center gap-4">
          <FileUpload onUpload={handleUpload} />
          <AnalyzeButton onAnalyze={handleAnalyze} />
        </div>

        {data && (
          <>
            <MonthlyChart data={data.monthly} />
            <CategoryPie data={data.categories} />
            <InsightCard insight={insight} />
          </>
        )}
      </div>
    </main>
  );
}
