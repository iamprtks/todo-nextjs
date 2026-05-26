import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
const AboutPage = () => {
  return (
    <div>
        <Link href={{pathname:"/contact", query:{name:'test'}}}>Go to Contact</Link>
        <Image
          src="/undraw_dream-gift_5ave.svg"
          width={250}
          height={250}
          alt="pic of author"
          />
    </div>
  )
}

export default AboutPage