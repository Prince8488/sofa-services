import Image from "next/image"

export default function Gallery() {

  const images = [
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
    "https://images.unsplash.com/photo-1615874959474-d609969a20ed",
    "https://images.unsplash.com/photo-1567016432779-094069958ea5"
  ]

  return (
    <div className="grid md:grid-cols-3 gap-6 p-10">

      {images.map((img,i)=>(
        <Image
          key={i}
          src={img}
          width={500}
          height={350}
          alt="sofa gallery"
          className="rounded-xl"
        />
      ))}

    </div>
  )
}