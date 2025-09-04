import React, { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import { getExpensesByMonth } from "../utils/expenses";
import { BarChart, PieChart } from "lucide-react";
import ExpensePieChart from "./ExpensePieChart";
import ExpenseBarChart from "./ExpenseBarChart";

const ExpenseChart = () => {
  const { expenses } = useExpenses();
  const [chartType, setChartType] = useState("pie");

  // Transform expenses for pie chart: group by category and sum amounts
  const chartData = [];
  const categoryTotals = {};

  expenses.forEach(exp => {
    const cat = exp.category || "Other";
    categoryTotals[cat] = (categoryTotals[cat] || 0) + Number(exp.amount);
  });

  for (const [name, value] of Object.entries(categoryTotals)) {
    chartData.push({ name, value });
  }

  // Monthly data for bar chart (keep your existing logic)
  const monthlyData = getExpensesByMonth(expenses);

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md text-center p-6">
        <h2 className="text-2xl font-semibold text-black mb-4">
          Expense Analytics
        </h2>
        <div className="flex justify-center mb-6 space-x-4">
          <button
            onClick={() => setChartType("pie")}
            className={`flex items-center cursor-pointer px-4 py-2 rounded-md transition-all font-semibold shadow ${
              chartType === "pie"
                ? "bg-expense text-black"
                : "bg-expense text-white opacity-70 hover:opacity-100"
            }`}
          >
            <PieChart size={18} className="mr-2" />
            <span className="text-black">Pie Chart</span>
          </button>
          <button
            onClick={() => setChartType("bar")}
            className={`flex items-center cursor-pointer px-4 py-2 rounded-md transition-all font-semibold shadow ${
              chartType === "bar"
                ? "bg-expense text-black"
                : "bg-expense text-white opacity-70 hover:opacity-100"
            }`}
          >
            <BarChart size={18} className="mr-2" />
            <span className="text-black">Bar Chart</span>
          </button>
        </div>
        <p className="text-black">
          Add some expenses to see your spending analytics
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-semibold text-black mb-4">
        Expense Analytics
      </h2>

      <div className="flex justify-center mb-6 space-x-4">
        <button
          onClick={() => setChartType("pie")}
          className={`flex items-center cursor-pointer px-4 py-2 rounded-md transition-all font-semibold shadow ${
            chartType === "pie"
              ? "bg-expense text-black"
              : "bg-expense text-white opacity-70 hover:opacity-100"
          }`}
        >
          <PieChart size={18} className="mr-2" />
          <span className="text-black">Pie Chart</span>
        </button>
        <button
          onClick={() => setChartType("bar")}
          className={`flex items-center cursor-pointer px-4 py-2 rounded-md transition-all font-semibold shadow ${
            chartType === "bar"
              ? "bg-expense text-black"
              : "bg-expense text-white opacity-70 hover:opacity-100"
          }`}
        >
          <BarChart size={18} className="mr-2" />
          <span className="text-black">Bar Chart</span>
        </button>
      </div>

      <div>
        {chartType === "pie" ? (
          <ExpensePieChart data={chartData} />
        ) : (
          <ExpenseBarChart data={monthlyData} />
        )}
      </div>
    </div>
  );
};

export default ExpenseChart;