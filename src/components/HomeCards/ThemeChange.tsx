"use client"
import React from 'react'
import ThemeToggleButton from '../ui/theme-toggle-button'

const ThemeChange = () => {
  return (
    <div className='my-20'>
        <div className='w-[61%] mx-auto flex items-center justify-center flex-wrap gap-4'>
       <ThemeToggleButton/>
       <ThemeToggleButton variant='circle' start='center'/>
       <ThemeToggleButton/>
       <ThemeToggleButton variant='gif' url='https://media.giphy.com/media/ArfrRmFCzYXsC6etQX/giphy.gif?cid=ecf05e47kn81xmnuc9vd5g6p5xyjt14zzd3dzwso6iwgpvy3&ep=v1_stickers_search&rid=giphy.gif&ct=s'/>
       <ThemeToggleButton variant='gif' url='https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NTN0djFuNDh0cXdmN2E0ZDFvMWx5MHk2dDNnc25xeG9rdHRydWwwYiZlcD12MV9zdGlja2Vyc190cmVuZGluZyZjdD1z/7TJXK0wFlYVeJYk3yH/giphy.gif'/>
       <ThemeToggleButton variant='polygon' start='center'/>
       <ThemeToggleButton/>
       <ThemeToggleButton variant='circle-blur' start='top-right'/>
        </div>
    </div>
  )
}

export default ThemeChange