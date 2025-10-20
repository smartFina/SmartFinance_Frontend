"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["#60a5fa", "#34d399", "#fbbf24", "#f87171", "#a78bfa"];

export default function CategoryPie({ data }: { data?: { Category: string; Amount: number }[] }) {
  const safeData = data || [];
  return (
    <div className="p-4 bg-white rounded-2xl shadow-md">
      <h2 className="text-lg font-semibold mb-3 text-blue-600">🍰 카테고리별 소비 비율</h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={safeData} dataKey="Amount" nameKey="Category" outerRadius={100} label>
            {safeData.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
