"use client"
import React from 'react'
import { useSearchParams } from 'next/navigation'


const Dashboard = () => {
    const usesearch = useSearchParams()
   
  return (
    <div>
      its dashboard {usesearch.get("")}
    </div>
  )
}

export default Dashboard
