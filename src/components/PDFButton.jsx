import React from "react";
import { jsPDF } from "jspdf";

export default function PDFButton({ overview, hotels, days, payments, inclusions, exclusions }) {
  const handleClick = () => {
    const doc = new jsPDF("p", "mm", "a4");
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const purple = "#6B21A8";

    // === HEADER ===
    doc.setDrawColor(107, 33, 168);
    doc.setFillColor(107, 33, 168);
    doc.roundedRect(10, 0, pageWidth - 20, 58, 5, 5, "F");

    doc.setTextColor("#ffffff");
    doc.setFontSize(34);
    doc.setFont("helvetica", "normal");
    doc.text(`Hi, ${overview.name || "Traveler"}!`, pageWidth / 2, 18, { align: "center" });

    doc.setFontSize(30);
    doc.setFont("helvetica", "bold");
    doc.text(`${overview.departure || "Departure"} Itinerary`, pageWidth / 2, 28, { align: "center" });

    doc.setFontSize(20);
    doc.setFont("helvetica", "normal");
    doc.text(`${overview.duration || 0} Nights`, pageWidth / 2, 38, { align: "center" });

    // === INFO BLOCK ===
    const blockY = 65;
    const blockHeight = 40;
    const margin = 10;
    const numCols = 5;
    const colWidth = (pageWidth - 2 * margin) / numCols;

    doc.setDrawColor(107, 33, 168);
    doc.roundedRect(margin, blockY, pageWidth - 2 * margin, blockHeight, 5, 5, "FD");

    const infoItems = [
      { label: "Departure From", value: overview.departure || "N/A" },
      { label: "Departure", value: overview.departureDate || "N/A" },
      { label: "Arrival", value: overview.arrivalDate || "N/A" },
      { label: "Destination", value: overview.arrival || "N/A" },
      { label: "No of Travelers", value: overview.travelers || 0 },
    ];

    doc.setFontSize(9);
    doc.setTextColor("#000000");
    doc.setFont("helvetica", "bold");

    infoItems.forEach((item, i) => {
      const colX = margin + i * colWidth + colWidth / 2;
      const labelY = blockY + 12;
      const valueY = blockY + 28;

      doc.text(item.label, colX, labelY, { align: "center" });
      doc.setFont("helvetica", "normal");
      doc.text(String(item.value), colX, valueY, { align: "center" });
      doc.setFont("helvetica", "bold");
    });

    // === MAIN CONTENT (Day plans, Payments, Hotels, Inclusions, Exclusions) ===
    let y = blockY + blockHeight + 20;
    const sectionGap = 20;
    const lineSpacing = 6;

    // --- Day Plans ---
    const blockWidth = pageWidth - 20;
    const dayBlockHeight = 70;
    const dayBlockWidth = 15;
    const dayContentGap = 10;

    days.forEach((day, i) => {
      doc.setFillColor(245, 240, 255);
      doc.setDrawColor(107, 33, 168);
      doc.roundedRect(margin, y, blockWidth, dayBlockHeight, 5, 5, "FD");

      const dayBlockY = y + (dayBlockHeight - 40) / 2;
      doc.setFillColor(purple);
      doc.roundedRect(margin + 5, dayBlockY, dayBlockWidth, 40, 3, 3, "F");
      doc.setTextColor("#fff");
      doc.setFontSize(10);
      doc.text(`Day ${i + 1}`, margin + 5 + dayBlockWidth / 2, dayBlockY + 38, {
        align: "center",
        angle: 90,
      });

      if (day.imageBase64) {
        doc.addImage(
          day.imageBase64,
          "JPEG",
          margin + 5 + dayBlockWidth + 5,
          y + (dayBlockHeight - 30) / 2,
          30,
          30
        );
      }

      let contentX = margin + 5 + dayBlockWidth + 5 + 30 + dayContentGap;
      let contentY = y + 10;
      doc.setFontSize(11);
      doc.setTextColor("#000");
      doc.text(`Morning: ${day.morning}`, contentX, contentY);
      contentY += 12;
      doc.text(`Afternoon: ${day.afternoon}`, contentX, contentY);
      contentY += 12;
      doc.text(`Evening: ${day.evening}`, contentX, contentY);

      y += dayBlockHeight + sectionGap;
      if (y + dayBlockHeight > pageHeight - 20) {
        doc.addPage();
        y = 20;
      }
    });

    // --- Payment Plan ---
    doc.setFontSize(14);
    doc.setTextColor(purple);
    doc.text("Payment Plan", 14, y);
    y += 8;

    let startX = 14;
    let startY = y + 8;
    let colGap = 50;

    ["Due Date", "Amount"].forEach((header, index) => {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text(header, startX + index * colGap, startY);
    });
    startY += lineSpacing;

    payments.forEach((p, rowIndex) => {
      const values = [p.due, `₹${p.amount}`];
      values.forEach((val, colIndex) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);
        doc.text(String(val), startX + colIndex * colGap, startY + rowIndex * lineSpacing);
      });
    });
    y = startY + payments.length * lineSpacing + sectionGap;

    // --- Hotel Bookings ---
    doc.setFontSize(14);
    doc.setTextColor(purple);
    doc.text("Hotel Bookings", 14, y);
    startX = 14;
    startY = y + 8;
    colGap = 35;

    ["City", "Check In", "Check Out", "Nights", "Hotel Name"].forEach((header, index) => {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text(header, startX + index * colGap, startY);
    });
    startY += lineSpacing;

    hotels.forEach((hotel, rowIndex) => {
      const values = [
        hotel.city,
        hotel.checkIn,
        hotel.checkOut,
        hotel.nights.toString(),
        hotel.name,
       
      ];
      values.forEach((val, colIndex) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);
        doc.text(String(val), startX + colIndex * colGap, startY + rowIndex * lineSpacing);
      });
    });
    y = startY + hotels.length * lineSpacing + sectionGap;

    // --- Inclusions / Exclusions ---
    doc.setFontSize(14);
    doc.setTextColor(purple);
    doc.text("Inclusions & Exclusions", 14, y);
    y += 8;

    startX = 14;
    colGap = 90;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Inclusions", startX, y);
    doc.text("Exclusions", startX + colGap, y);
    y += lineSpacing;

    const maxRows = Math.max(inclusions.length, exclusions.length);
    for (let i = 0; i < maxRows; i++) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      if (inclusions[i]) doc.text(`• ${inclusions[i]}`, startX, y + i * lineSpacing);
      if (exclusions[i]) doc.text(`• ${exclusions[i]}`, startX + colGap, y + i * lineSpacing);
    }
    y = y + maxRows * lineSpacing + sectionGap;

    // --- Footer ---
    doc.setFontSize(10);
    doc.setTextColor("#888");
    doc.text("Generated by Vigovia", pageWidth - 50, pageHeight - 10);

    // ✅ Save the PDF (download)
    doc.save(`${overview.title || "Itinerary"}.pdf`);
  };

  return (
    <div className="flex justify-center mt-8">
      <button
        onClick={handleClick}
        className="bg-purple-700 hover:bg-purple-800 text-white font-semibold px-8 py-4 rounded-lg shadow-md transition-colors duration-200 text-lg"
      >
        Generate Styled PDF
      </button>
    </div>
  );
}
