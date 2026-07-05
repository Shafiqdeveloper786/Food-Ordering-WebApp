import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <div className="h-12 md:h-24 p-4 lg:px-20 xl:px-40 text-red-500 flex items-center justify-center">
    <Link href="/" className="font-bold text-xl">Massimo</Link>
    <p> © 2026 Your Company. All rights reserved.</p>
    </div>
  )
}

export default Footer