
"use client";
import CalculatorForm from "@/components/CalculatorForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-6 text-green-700">
          Micro-Drip Irrigation Cost Calculator
        </h1>
        <CalculatorForm />
      </div>
    </main>
  );
}
