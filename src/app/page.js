"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="h-screen w-screen bg-black flex justify-center items-center">
      <div className="flex justify-center items-center gap-4">
        <button
          onClick={() => router.push("/add-vehicle")}
          className="w-40 h-20 rounded-2xl bg-red-500 text-white text-xl font-semibold cursor-pointer"
        >
          Add Vehicle
        </button>
        <button
          onClick={() => router.push("/book-vehicle")}
          className="w-40 h-20 rounded-2xl bg-blue-400 cursor-pointer text-white text-xl font-semibold"
        >
          Search and Book
        </button>
      </div>
    </div>
  );
}
