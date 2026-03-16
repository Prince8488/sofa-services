"use client"

import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="flex justify-between p-6 shadow">

      <h1 className="text-2xl font-bold">
        Urban Sofa Care
      </h1>

      <div className="flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/services">Services</Link>
        <Link href="/gallery">Gallery</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/contact">Contact</Link>
      </div>

    </nav>
  )
}