import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import "./index.css";
import TourOverviewForm from "./components/TourOverviewForm";
import HotelForm from "./components/HotelForm";
import DayPlanForm from "./components/DayPlanForm";
import PaymentPlanForm from "./components/PaymentPlanFrom";
import InclusionsExclusionsForm from "./components/InclusiosExclusionsForm";
import PDFButton from "./components/PDFButton";


export default function PlanPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const planTitleFromState = location.state?.planTitle || "";

  const [overview, setOverview] = useState({ title: planTitleFromState });
  const [hotels, setHotels] = useState([{ name: "", city: "", checkIn: "", checkOut: "", nights: 1 }]);
  const [days, setDays] = useState([{ morning: "", afternoon: "", evening: "", transport: "" ,image: ""}]);
  const [payments, setPayments] = useState([{ amount: "", due: "" }]);
  const [inclusions, setInclusions] = useState([]);
  const [exclusions, setExclusions] = useState([]);

  useEffect(() => {
    if (planTitleFromState) {
      setOverview(prev => ({ ...prev, title: planTitleFromState }));
    }
  }, [planTitleFromState]);

  return (
    <div className="max-w-5xl mx-auto p-4 relative">
      {/* Back Button */}
      <button
        className="absolute top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        onClick={() => navigate("/")}
      >
        Back
      </button>

      {/* Title */}
      <h1 className="text-3xl font-bold text-center mb-6">
        Plan Details for: {overview.title}
      </h1>

      {/* Forms */}
      <TourOverviewForm value={overview} onChange={setOverview} />
      <HotelForm hotels={hotels} setHotels={setHotels} />
      <DayPlanForm days={days} setDays={setDays} />
      <PaymentPlanForm payments={payments} setPayments={setPayments} />
      <InclusionsExclusionsForm
        inclusions={inclusions}
        exclusions={exclusions}
        setInclusions={setInclusions}
        setExclusions={setExclusions}
      />
      <PDFButton
        overview={overview}
        hotels={hotels}
        days={days}
        payments={payments}
        inclusions={inclusions}
        exclusions={exclusions}
      />
    </div>
  );
}
