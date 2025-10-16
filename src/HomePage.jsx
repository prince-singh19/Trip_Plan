import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const [plans, setPlans] = useState([]);
  const [planTitle, setPlanTitle] = useState("");
  const [userName, setUserName] = useState("");
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [assignmentDate, setAssignmentDate] = useState("");
  const navigate = useNavigate();

  // Load plans from localStorage (only once on mount)
  useEffect(() => {
    const storedPlans = JSON.parse(localStorage.getItem("plans")) || [];
    setPlans(storedPlans);
  }, []);

  const savePlans = (updatedPlans) => {
    setPlans(updatedPlans);
    localStorage.setItem("plans", JSON.stringify(updatedPlans));
  };

  const handleAddPlan = () => {
    if (!planTitle.trim()) {
      alert("Please enter a plan title.");
      return;
    }
    const newPlan = {
      id: Date.now().toString(),
      title: planTitle,
      userName,
      assignmentTitle,
      assignmentDate,
      data: {},
    };
    const updatedPlans = [...plans, newPlan]; // add at the end
    savePlans(updatedPlans);

    // reset inputs
    setPlanTitle("");
    setUserName("");
    setAssignmentTitle("");
    setAssignmentDate("");
  };

  const handleDeletePlan = (id) => {
    const updatedPlans = plans.filter((p) => p.id !== id);
    savePlans(updatedPlans);
  };

  const handleOpenPlan = (plan) => {
    navigate(`/plan/${plan.id}`, { state: { planTitle: plan.title } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-4">
          Vigovia Assignment
        </h1>
        <hr className="mb-6" />

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <input
            type="text"
            placeholder="Your Name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none w-full"
          />
          <input
            type="text"
            placeholder="Assignment Title"
            value={assignmentTitle}
            onChange={(e) => setAssignmentTitle(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none w-full"
          />
          <input
            type="date"
            value={assignmentDate}
            onChange={(e) => setAssignmentDate(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none w-full"
          />
        </div>

        {/* Add Plan */}
        <div className="flex mb-6">
          <input
            type="text"
            placeholder="Enter plan title"
            value={planTitle}
            onChange={(e) => setPlanTitle(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <button
            onClick={handleAddPlan}
            className="ml-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Add Plan
          </button>
        </div>

        {/* Plans List */}
        <div>
          {plans.length === 0 ? (
            <p className="text-gray-500 text-center">No plans added yet.</p>
          ) : (
            <ul className="space-y-3">
              {[...plans].reverse().map((plan) => (
                <li
                  key={plan.id}
                  className="flex justify-between items-center bg-gray-50 px-4 py-2 rounded-lg shadow hover:bg-indigo-50 transition"
                >
                  <span className="font-medium text-gray-700">{plan.title}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenPlan(plan)}
                      className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
                    >
                      Go to Plan
                    </button>
                    <button
                      onClick={() => handleDeletePlan(plan.id)}
                      className="text-red-500 hover:text-red-700 font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
