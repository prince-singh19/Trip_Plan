import React from "react";

export default function DayPlanForm({ days, setDays }) {
  const updateDay = (i, data) =>
    setDays(days.map((d, idx) => (idx === i ? { ...d, ...data } : d)));

  const addDay = () =>
    setDays([
      ...days,
      { morning: "", afternoon: "", evening: "", transport: "", imageBase64: null },
    ]);

  const removeDay = (i) => setDays(days.filter((_, idx) => idx !== i));

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800">Daily Itinerary</h2>
        <p className="text-gray-500 mt-1">Outline the plan for each day.</p>
      </div>
      <hr />
      <div className="space-y-6">
        {days.map((day, i) => (
          <div
            key={i}
            className="p-4 border rounded-lg bg-gray-50 space-y-4 relative"
          >
            <div className="flex justify-between items-center mb-2">
              <label className="text-lg font-bold text-indigo-600">
                Day {i + 1}
              </label>
              {days.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeDay(i)}
                  className="bg-red-500 text-white rounded-full h-7 w-7 flex items-center justify-center font-bold hover:bg-red-600 transition"
                  aria-label="Remove Day"
                >
                  &times;
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Morning Activity
                </label>
                <input
                  placeholder="e.g., Museum Visit"
                  value={day.morning}
                  onChange={(e) => updateDay(i, { morning: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Afternoon Activity
                </label>
                <input
                  placeholder="e.g., City Tour"
                  value={day.afternoon}
                  onChange={(e) => updateDay(i, { afternoon: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Evening Activity
                </label>
                <input
                  placeholder="e.g., Dinner Cruise"
                  value={day.evening}
                  onChange={(e) => updateDay(i, { evening: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
             
              {/* Image Upload */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Upload Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        updateDay(i, { imageBase64: reader.result });
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="w-full"
                />

                {/* Preview */}
                {day.imageBase64 && (
                  <img
                    src={day.imageBase64}
                    alt={`Day ${i + 1}`}
                    className="mt-3 h-40 w-full object-cover rounded-lg shadow-md"
                  />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-6">
        <button
          type="button"
          onClick={addDay}
          className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition font-semibold text-lg focus:ring-4 focus:ring-indigo-300 outline-none"
        >
          + Add Day
        </button>
      </div>
    </div>
  );
}
