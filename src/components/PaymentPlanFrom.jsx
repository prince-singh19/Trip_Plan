import React from "react";

export default function PaymentPlanForm({ payments, setPayments }) {
  const updatePayment = (i, data) =>
    setPayments(payments.map((p, idx) => (idx === i ? { ...p, ...data } : p)));
  const addPayment = () =>
    setPayments([...payments, { amount: "", due: "" }]);
  const removePayment = (i) =>
    setPayments(payments.filter((_, idx) => idx !== i));

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800">Payment Plan</h2>
        <p className="text-gray-500 mt-1">Define payment installments.</p>
      </div>
      <hr />
      <div className="space-y-4">
        {payments.map((p, i) => (
          <div
            key={i}
            className="flex items-center space-x-4 bg-gray-50 p-3 rounded-lg"
          >
            {/* Amount Input */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Amount (₹)
              </label>
              <input
                placeholder="Amount"
                type="number"
                value={p.amount}
                onChange={(e) => updatePayment(i, { amount: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            {/* Due Date Input */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={p.due}
                onChange={(e) => updatePayment(i, { due: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            {/* Remove Button (no icon, just X) */}
            {payments.length > 1 && (
              <button
                type="button"
                onClick={() => removePayment(i)}
                className="mt-6 bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
              >
                X
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add Installment Button */}
      <div className="border-t pt-6">
        <button
          type="button"
          onClick={addPayment}
          className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition font-semibold text-lg focus:ring-4 focus:ring-indigo-300 outline-none"
        >
          + Add Installment
        </button>
      </div>
    </div>
  );
}
