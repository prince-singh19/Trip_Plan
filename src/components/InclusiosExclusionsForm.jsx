import React, { useState } from "react";

export default function InclusionsExclusionsForm({ inclusions, exclusions, setInclusions, setExclusions }) {
   const [newInclusion, setNewInclusion] = useState("");
  const [newExclusion, setNewExclusion] = useState("");

  const addInclusion = () => { if (newInclusion.trim()) { setInclusions([...inclusions, newInclusion]); setNewInclusion(""); }};
  const addExclusion = () => { if (newExclusion.trim()) { setExclusions([...exclusions, newExclusion]); setNewExclusion(""); }};
  const removeInclusion = i => setInclusions(inclusions.filter((_, idx) => idx !== i));
  const removeExclusion = i => setExclusions(exclusions.filter((_, idx) => idx !== i));

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800">Inclusions & Exclusions</h2>
            <p className="text-gray-500 mt-1">Specify what's included in the package.</p>
        </div>
        <hr />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Inclusions */}
            <div>
                <h3 className="text-xl font-semibold text-green-700 mb-3">Inclusions</h3>
                <div className="flex space-x-2 mb-4">
                    <input value={newInclusion} onChange={e => setNewInclusion(e.target.value)} placeholder="e.g., Airport Transfers" className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none" />
                    <button onClick={addInclusion} className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition">Add</button>
                </div>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {inclusions.map((item, i) => <li key={i} className="flex justify-between items-center"><span>{item}</span><button onClick={() => removeInclusion(i)} className="text-red-500 hover:text-red-700">&times;</button></li>)}
                </ul>
            </div>
            {/* Exclusions */}
            <div>
                <h3 className="text-xl font-semibold text-red-700 mb-3">Exclusions</h3>
                <div className="flex space-x-2 mb-4">
                    <input value={newExclusion} onChange={e => setNewExclusion(e.target.value)} placeholder="e.g., Visa Fees" className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none" />
                    <button onClick={addExclusion} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition">Add</button>
                </div>
                 <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {exclusions.map((item, i) => <li key={i} className="flex justify-between items-center"><span>{item}</span><button onClick={() => removeExclusion(i)} className="text-red-500 hover:text-red-700">&times;</button></li>)}
                </ul>
            </div>
        </div>
    </div>
  );
}