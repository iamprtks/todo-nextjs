import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const CustomNotFound = () => {
  return (
    <div>
        <Image src='undraw_dream-gift_5ave.svg' alt='404' width={300} height={300} />
        <h1>404- Page not Found</h1>
        <p>page doesnt exist</p>
        <Link href='/'>Go to Home</Link>
    </div>
  )
}

export default CustomNotFound