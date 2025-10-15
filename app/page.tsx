"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState<any>(null);

  const fastAPI_URL = process.env.NEXT_PUBLIC_FAST_API_URL;

  useEffect(() => {
    if (!fastAPI_URL) {
      console.error("FAST_API_URL is not defined");
      return;
    }
    fetch(fastAPI_URL) // FastAPI 주소
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error(err));
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-10 bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">💰 SmartFinance Dashboard</h1>
      {data ? (
        <div className="text-lg text-green-700">
          백엔드 연결 성공: {data.message}
        </div>
      ) : (
        <div className="text-gray-500">백엔드 연결 중...</div>
      )}
    </main>
  );
}
