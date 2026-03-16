import Image from "next/image"

export default function Services() {

  const services = [
    {
      title: "Sofa Repair",
      img: "https://images.unsplash.com/photo-1582582494700-8c36b4a0a9b2",
      desc: "Fix broken frames, springs and cushions."
    },
    {
      title: "Sofa Upholstery",
      img: "https://images.unsplash.com/photo-1618220179428-22790b461013",
      desc: "Transform your sofa with premium fabrics."
    },
    {
      title: "Sofa Cleaning",
      img: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77",
      desc: "Professional deep cleaning and stain removal."
    }
  ]

  return (
    <section className="py-20 grid md:grid-cols-3 gap-8 px-10">

      {services.map((s,i)=>(
        <div key={i} className="shadow-lg rounded-xl p-4">

          <Image
            src={s.img}
            alt={s.title}
            width={400}
            height={300}
            className="rounded-xl"
          />

          <h3 className="text-xl font-semibold mt-4">{s.title}</h3>

          <p>{s.desc}</p>

        </div>
      ))}

    </section>
  )
}