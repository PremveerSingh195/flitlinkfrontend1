"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

function page() {
  const [capacityRequired, setCapacityRequired] = useState("");
  const [fromPincode, setFromPincode] = useState("");
  const [toPincode, setToPincode] = useState("");
  const [startTime, setStartTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const customerId = "customer123";

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setVehicles([]);

    try {
      const params = new URLSearchParams({
        capacityRequired,
        fromPincode,
        toPincode,
        startTime,
      });

      const res = await fetch(
        `http://localhost:3500/api/vehicles/available?${params.toString()}`
      );
      const data = await res.json();

      if (res.ok) {
        setVehicles(data.vehicles || []);
        if ((data.vehicles || []).length === 0) {
          setMessage("No vehicles available for this search.");
        }
      } else {
        setMessage(`Error: ${data.error || "Something went wrong"}`);
      }
    } catch (error) {
      setMessage("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async (vehicleId) => {
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:3500/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicleId,
          fromPincode,
          toPincode,
          startTime,
          customerId,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Booking confirmed!");
      } else {
        setMessage(`Error: ${data.error || "Booking failed"}`);
      }
    } catch (error) {
      setMessage("Network error while booking.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Search & Book Vehicle
      </h1>

      <form
        onSubmit={handleSearch}
        className="bg-white shadow rounded-lg p-6 mb-6"
      >
        <div className="grid gap-4">
          <div>
            <label className="block font-medium">Capacity Required (KG)</label>
            <input
              type="number"
              value={capacityRequired}
              onChange={(e) => setCapacityRequired(e.target.value)}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          <div>
            <label className="block font-medium">From Pincode</label>
            <input
              type="text"
              value={fromPincode}
              onChange={(e) => setFromPincode(e.target.value)}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          <div>
            <label className="block font-medium">To Pincode</label>
            <input
              type="text"
              value={toPincode}
              onChange={(e) => setToPincode(e.target.value)}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          <div>
            <label className="block font-medium">Start Date & Time</label>
            <input
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700"
            disabled={loading}
          >
            {loading ? "Searching..." : "Search Availability"}
          </button>
        </div>
      </form>

      <div className="flex justify-center items-center gap-4 my-5 ">
        <button
          onClick={() => router.push("/")}
          className="w-40 h-10 rounded-xl bg-red-500 text-white text-sm font-semibold cursor-pointer px-5"
        >
          Home
        </button>
        <button
          onClick={() => router.push("/add-vehicle")}
          className="w-40 h-10 rounded-xl bg-blue-400 cursor-pointer text-white text-sm font-semibold px-5"
        >
          Add Vehicle
        </button>
      </div>

      {/* Results */}
      {message && <p className="mb-4 text-center font-medium">{message}</p>}

      <div className="space-y-4">
        {vehicles.map((v) => (
          <div
            key={v._id}
            className="p-4 border rounded-lg shadow flex justify-between items-center"
          >
            <div>
              <h2 className="text-lg font-semibold">{v.name}</h2>
              <p>Capacity: {v.capacityKg} KG</p>
              <p>Tyres: {v.tyres}</p>
              <p>
                Estimated Duration: {v.estimatedRideDurationHours || "N/A"} hrs
              </p>
            </div>
            <button
              onClick={() => handleBook(v._id)}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              disabled={loading}
            >
              {loading ? "Booking..." : "Book Now"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default page;
