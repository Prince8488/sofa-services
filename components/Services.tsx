import Image from "next/image"

const services = [
{
title:"Sofa Repair",
img:"https://images.unsplash.com/photo-1582582494700-8c36b4a0a9b2",
desc:"Fix broken frames, cushions and springs."
},
{
title:"Sofa Upholstery",
img:"https://images.unsplash.com/photo-1618220179428-22790b461013",
desc:"Give your sofa a brand new look."
},
{
title:"Sofa Cleaning",
img:"https://images.unsplash.com/photo-1556912173-3bb406ef7e77",
desc:"Deep cleaning and stain removal."
}
]

export default function Services(){

return(

<section className="grid md:grid-cols-3 gap-8 p-10">

{services.map((s,i)=>(
<div key={i} className="shadow-lg p-4 rounded-xl">

<Image
src={s.img}
width={400}
height={250}
alt={s.title}
/>

<h3 className="text-xl font-semibold mt-4">
{s.title}
</h3>

<p>{s.desc}</p>

</div>
))}

</section>

)

}