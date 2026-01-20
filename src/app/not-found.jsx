
'use client'

import { styled } from '@mui/material'
import Link from 'next/link'
 
export default function NotFound() {
  return (
    <NotfoundContainer>
      <h2>Not Found</h2>
      <p>Could not find requested resource</p>
      <Link href="/">Return Home</Link>
    </NotfoundContainer>
  )
}

const NotfoundContainer=styled('div')`

width:100vw;
height:100vh;

`