"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const [file, setFile] = useState<File | null>(null);
  const [monthlyData, setMonthlyData] = useState<any[]>([]);
  const [categoryData, setCategoryData] = useState<any[]>([]);
  const [insight, setInsight] = useState<string>("");

  const handleUpload = async () => {
    if (!file) return alert("CSV 파일을 선택하세요!");

    const formData = new FormData();
    formData.append("file", file);

    // 1️⃣ CSV 업로드 → 분석
    const res = await fetch("http://127.0.0.1:8000/api/analyze/", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setMonthlyData(data.monthly_summary);
    setCategoryData(data.category_summary);

    // 2️⃣ Gemini 인사이트 요청
    const insightRes = await fetch("http://127.0.0.1:8000/api/insights/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        monthly_summary: data.monthly_summary,
        category_summary: data.category_summary,
      }),
    });

    const insightData = await insightRes.json();
    setInsight(insightData.insight);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">💰 SmartFinance Dashboard</h1>

      {/* 파일 업로드 */}
      <div className="flex gap-3 items-center">
        <input
          type="file"
          accept=".csv"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="border p-2 rounded"
        />
        <Button onClick={handleUpload}>분석 시작</Button>
      </div>

      {/* 월별 지출 차트 */}
      {monthlyData.length > 0 && (
        <Card className="p-4">
          <h2 className="text-xl font-semibold mb-2">📆 월별 지출</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <XAxis dataKey="Month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="Amount" fill="#3b82f6" radius={6} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* 카테고리별 지출 차트 */}
      {categoryData.length > 0 && (
        <Card className="p-4">
          <h2 className="text-xl font-semibold mb-2">📊 카테고리별 지출</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={categoryData}>
              <XAxis dataKey="Category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="Amount" fill="#10b981" radius={6} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* AI 인사이트 */}
      {insight && (
        <Card className="p-4 bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200">
          <h2 className="text-xl font-semibold mb-2">🤖 AI 소비 인사이트</h2>
          <CardContent>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{insight}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
