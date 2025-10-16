import React from "react";

export default function TourOverviewForm({ value, onChange }) {
  return (
    <div className="w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800">Tour Overview</h2>
        <p className="text-gray-500 mt-1">Start with the main details of your trip.</p>
      </div>
      <hr />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Name */}
        <div className="md:col-span-2">
          <label htmlFor="name" className="block text-sm font-medium text-gray-600 mb-1">Name</label>
          <input
            id="name"
            type="text"
            placeholder="e.g., John Doe"
            value={value.name || ""}
            onChange={(e) => onChange({ ...value, name: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition"
          />
        </div>

        {/* Trip Title */}
        <div className="md:col-span-2">
          <label htmlFor="tripTitle" className="block text-sm font-medium text-gray-600 mb-1">Trip Title</label>
          <input
            id="tripTitle"
            type="text"
            placeholder="e.g., Summer Trip to the Alps"
            value={value.title || ""}
            onChange={(e) => onChange({ ...value, title: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition"
          />
        </div>

        {/* Duration */}
        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-gray-600 mb-1">Duration (days)</label>
          <input
            id="duration"
            type="number"
            placeholder="e.g., 10"
            value={value.duration || ""}
            onChange={(e) => onChange({ ...value, duration: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition"
          />
        </div>

        {/* Travelers */}
        <div>
          <label htmlFor="travelers" className="block text-sm font-medium text-gray-600 mb-1">Travelers</label>
          <input
            id="travelers"
            type="number"
            placeholder="e.g., 2"
            value={value.travelers || ""}
            onChange={(e) => onChange({ ...value, travelers: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition"
          />
        </div>

        {/* Departure Location */}
        <div>
          <label htmlFor="departure" className="block text-sm font-medium text-gray-600 mb-1">Departure Location</label>
          <input
            id="departure"
            type="text"
            placeholder="e.g., New York, USA"
            value={value.departure || ""}
            onChange={(e) => onChange({ ...value, departure: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition"
          />
        </div>

        {/* Departure Time */}
        <div>
          <label htmlFor="departureDate" className="block text-sm font-medium text-gray-600 mb-1">Departure Date</label>
            <input
              id="departureDate"
              type="date"
              value={value.departureDate || ""}
              onChange={(e) => onChange({ ...value, departureDate: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition"
            />
        </div>

        {/* Arrival Location */}
        <div>
          <label htmlFor="arrival" className="block text-sm font-medium text-gray-600 mb-1">Arrival Location</label>
          <input
            id="arrival"
            type="text"
            placeholder="e.g., Geneva, Switzerland"
            value={value.arrival || ""}
            onChange={(e) => onChange({ ...value, arrival: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition"
          />
        </div>

        {/* Arrival Time */}
        <div>
           <label htmlFor="arrivalDate" className="block text-sm font-medium text-gray-600 mb-1">Arrival Date</label>
            <input
              id="arrivalDate"
              type="date"
              value={value.arrivalDate || ""}
              onChange={(e) => onChange({ ...value, arrivalDate: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition"
            />
        </div>
      </div>
    </div>
  );
}
