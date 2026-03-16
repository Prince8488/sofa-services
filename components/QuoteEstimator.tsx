"use client"

import { useState } from "react"

export default function QuoteEstimator(){

const [price,setPrice] = useState<number>()

function estimate(service:string){

if(service==="repair") setPrice(2000)
if(service==="cleaning") setPrice(1500)
if(service==="upholstery") setPrice(6000)

}

return(

<div id="quote" className="text-center py-16">

<h2 className="text-3xl font-bold">
Instant Quote
</h2>

<div className="flex justify-center gap-4 mt-6">

<button
onClick={()=>estimate("repair")}
className="bg-gray-800 text-white px-4 py-2"
>
Repair
</button>

<button
onClick={()=>estimate("cleaning")}
className="bg-gray-800 text-white px-4 py-2"
>
Cleaning
</button>

<button
onClick={()=>estimate("upholstery")}
className="bg-gray-800 text-white px-4 py-2"
>
Upholstery
</button>

</div>

{price && (
<p className="mt-6 text-xl">
Estimated Price ₹{price}
</p>
)}

</div>

)

}