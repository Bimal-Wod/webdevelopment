
'use client'
import React from 'react'
import { useParams } from 'next/navigation'

const Blog = () => {
     const useparams = useParams()
  return (
    <div>
      its a name is {useparams.slug}
    </div>
  )
}

export default Blog
