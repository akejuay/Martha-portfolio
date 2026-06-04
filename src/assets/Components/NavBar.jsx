import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faDatabase } from '@fortawesome/free-solid-svg-icons'
import React from 'react'
import { Link } from 'react-router-dom'

function NavBar({tag}) {
  return (
    <>
    <div className='bg-gray-200 '>
      <nav className='items-center text-white flex justify-between pt-2 gap-20 max-w-7xl mx-auto'>
        <div>
          <Link className='text-2xl px-20 py-8 text-black'> <FontAwesomeIcon icon={faDatabase} /> {tag} </Link>
        </div>
         <ul className='flex gap-20 justify-center font-medium text-black px-8 py-8 items-center'>
            <li className='text-sm uppercase'><Link>About me</Link></li>
            <li className='uppercase text-sm'><Link>Skills</Link></li>
            <li className='uppercase text-sm'><Link>Portfolio</Link></li>
            <button className='uppercase px-8 text-sm py-2 rounded-full text-black bg-white'><Link>contact me</Link></button>
          </ul>
      </nav> 
    </div>
    </>
  )
}

export default NavBar
