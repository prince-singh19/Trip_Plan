import React from "react";

export default function HotelForm({ hotels, setHotels }) {
 const updateHotel = (i, data) => setHotels(hotels.map((h, idx) => (idx === i ? { ...h, ...data } : h)));
  const addHotel = () => setHotels([...hotels, { name: "", city: "", checkIn: "", checkOut: "", nights: 1 }]);
  const removeHotel = (i) => setHotels(hotels.filter((_, idx) => idx !== i));

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800">Hotel Accommodations</h2>
        <p className="text-gray-500 mt-1">Add and manage your hotel stays.</p>
      </div>
      <hr />
      <div className="space-y-6">
        {hotels.map((hotel, i) => (
          <div key={i} className="p-4 border rounded-lg bg-gray-50 space-y-4 relative">
            {hotels.length > 1 && (
              <button type="button" onClick={() => removeHotel(i)} className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full h-7 w-7 flex items-center justify-center font-bold hover:bg-red-600 transition" aria-label="Remove Hotel">&times;</button>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-600 mb-1">Hotel Name</label><input placeholder="Hotel Name" value={hotel.name} onChange={(e) => updateHotel(i, { name: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
              <div><label className="block text-sm font-medium text-gray-600 mb-1">City</label><input placeholder="City" value={hotel.city} onChange={(e) => updateHotel(i, { city: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
              <div><label className="block text-sm font-medium text-gray-600 mb-1">Nights</label><input type="number" placeholder="Nights" value={hotel.nights} onChange={(e) => updateHotel(i, { nights: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
              <div><label className="block text-sm font-medium text-gray-600 mb-1">Check-In</label><input type="date" value={hotel.checkIn} onChange={(e) => updateHotel(i, { checkIn: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
              <div><label className="block text-sm font-medium text-gray-600 mb-1">Check-Out</label><input type="date" value={hotel.checkOut} onChange={(e) => updateHotel(i, { checkOut: e.target.value })} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none" /></div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t pt-6"><button type="button" onClick={addHotel} className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition font-semibold text-lg focus:ring-4 focus:ring-indigo-300 outline-none">+ Add Hotel</button></div>
    </div>
  );
}