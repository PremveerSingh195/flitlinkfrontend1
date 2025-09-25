"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

function page() {
  const [name, setName] = useState("");
  const [capacityKg, setCapacityKg] = useState("");
  const [tyres, setTyres] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:3500/api/vehicles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          capacityKg: Number(capacityKg),
          tyres: Number(tyres),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Vehicle added successfully!");
        setName("");
        setCapacityKg("");
        setTyres("");
      } else {
        setMessage(`Error: ${data.error || "Something went wrong"}`);
      }
    } catch (error) {
      setMessage("Network error, please try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">Add Vehicle</h1>

        <div className="mb-4">
          <label className="block font-medium mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block font-medium mb-1">Capacity (KG)</label>
          <input
            type="number"
            value={capacityKg}
            onChange={(e) => setCapacityKg(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block font-medium mb-1">Tyres</label>
          <input
            type="number"
            value={tyres}
            onChange={(e) => setTyres(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
        >
          Add Vehicle
        </button>

        {message && <p className="mt-4 text-center font-medium">{message}</p>}
      </form>
      <div className="flex justify-center items-center gap-4 mt-5">
        <button
          onClick={() => router.push("/")}
          className="w-40 h-10 rounded-xl bg-red-500 text-white text-sm font-semibold cursor-pointer px-5"
        >
          Home
        </button>
        <button
          onClick={() => router.push("/book-vehicle")}
          className="w-40 h-10 rounded-xl bg-blue-400 cursor-pointer text-white text-sm font-semibold px-5"
        >
          Search and Book
        </button>
      </div>
    </div>
  );
}

export default page;
