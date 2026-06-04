import React from 'react'
import { Link } from 'react-router-dom'
const infocard = [
    {
        name: "Martha Okeoghene Oletu",
        tag: "Teacher",
        createdAt: "20th November, 2025",
        image: "./images/Martha.png",
        link: "/martha",
    },
    {
        name: "Martha Okeoghene Oletu",
        tag: "Student",
        createdAt: "20th November, 2045",
        image: "./paulfolder/paulimg.png",
        link: '/paul',
    },
    {
        name: "Yusuf Morufa Abiodun",
        tag: "Student",
        createdAt: "20th October, 2022",
        image: "./abiodunfolder/abiodunimg.png",
        link: '/abiodun',
    },
    {
        name: "Faith Patrick ",
        tag: "Student",
        createdAt: "20th October, 2021",
        image: "./faith/faithimg.png",
        link: '/faith',
    },
]

export default function CardOverview() {
  return (
      <div className='bg-gray-200  h-screen'>
        <div className='max-w-7xl mx-auto grid gap-8 py-16 lg:grid-cols-3 grid-cols-1'>
            {infocard.map((item)=>(
              <Link to={item.link} key={item.createdAt} className='bg-white shadow-2xl px-8 py-8 rounded-2xl'>
                <div className='flex justify-center items-center mb-5'>
                  <img src={item.image} alt={item.name} className='h-64' />
                </div>
                <div className='flex justify-between items-center mb-3'>
                  <p className='text-sm font-thin'>Name:</p>
                  <h2 className='text-base font-medium'>{item.name}</h2>
                </div>
                <div className='flex justify-between items-center'>
                  <p>Tag:</p>
                  <p>{item.tag}</p>
                </div>
                <p>{item.createdAt}</p>
              </Link>
            ))}
        </div>
      </div>
  )
}