"use client"

import { useState } from "react"

export default function BeforeAfter(){

const [pos,setPos] = useState(50)

return(

<div className="relative max-w-4xl mx-auto">

<img src="/before.jpg"/>

<img
src="/after.jpg"
style={{clipPath:`inset(0 ${100-pos}% 0 0)`}}
className="absolute top-0"
/>

<input
type="range"
min="0"
max="100"
value={pos}
onChange={(e)=>setPos(Number(e.target.value))}
className="w-full"
/>

</div>

)

}