"use client"

import { useState } from "react"

export default function QuoteEstimator() {

  const [type,setType] = useState("")
  const [price,setPrice] = useState<number | null>(null)

  const estimate = () => {

    if(type==="repair") setPrice(2000)
    if(type==="upholstery") setPrice(6000)
    if(type==="cleaning") setPrice(1500)
  }

  return (
    <div className="p-10 text-center">

      <h2 className="text-3xl font-bold">Instant Quote</h2>

      <select
        className="border p-3 mt-6"
        onChange={(e)=>setType(e.target.value)}
      >
        <option>Select Service</option>
        <option value="repair">Sofa Repair</option>
        <option value="upholstery">Upholstery</option>
        <option value="cleaning">Cleaning</option>
      </select>

      <button
        onClick={estimate}
        className="ml-4 bg-black text-white px-4 py-3"
      >
        Estimate
      </button>

      {price && (
        <p className="mt-6 text-xl">
          Estimated Cost: ₹{price}
        </p>
      )}

    </div>
  )
}