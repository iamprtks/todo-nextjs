import React from 'react'

const DynamicPageSlug = async({params}:{params:Promise<{category: string, slug: string}>}) => {
    const {category , slug} = await params;
  return (
    <div>page {category}, {slug}</div>
  )
}

export default DynamicPageSlug