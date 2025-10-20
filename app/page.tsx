"use client";

import React, { useState, useEffect } from "react";
import MonthlyChart from "@/components/charts/MonthlyChart";
import CategoryPie from "@/components/charts/CategoryPie";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Dashboard() {
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<any>(null);
  const [insight, setInsight] = useState<string>("");

  const handleUpload = async () => {
    if (!file) return alert("CSV 파일을 선택하세요!");
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://127.0.0.1:8000/api/upload", {
      method: "POST",
      body: formData,
    });
    const json = await res.json();
    alert(json.message || "업로드 완료!");
  };

  const handleAnalyze = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/analyze");
    const json = await res.json();
    setData(json);

    const insightRes = await fetch("http://127.0.0.1:8000/api/insights");
    const insightJson = await insightRes.json();
    setInsight(insightJson.insight || "AI 인사이트를 불러올 수 없습니다.");
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-center">💰 SmartFinance Dashboard</h1>

        {/* 파일 업로드 영역 */}
        <div className="flex items-center justify-center gap-4">
          <input
            type="file"
            accept=".csv"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="border rounded-lg p-2 bg-white"
          />  
          <Button onClick={handleUpload}>업로드</Button>
          <Button onClick={handleAnalyze} variant="outline">분석 시작</Button>
        </div>

        {/* 분석 결과 */}
        {data && (
          <>
            <MonthlyChart data={data.monthly} />
            <CategoryPie data={data.categories} />

            <Card className="p-4 bg-blue-50 border border-blue-200">
              <CardContent>
                <h2 className="font-semibold text-lg mb-2">💡 AI 인사이트</h2>
                <p>{insight}</p>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </main>
  );
}
