import React from 'react'
// @ts-ignore
const DynamicNewDocsPage = async({params}) => {
    const {newslug} = await params;
  return (
    <div>DynamicNewDocsPage {newslug?.join("/")}</div>
  )
}

export default DynamicNewDocsPage