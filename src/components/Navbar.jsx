import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row gap-20 place-content-center pb-2 mb-2 text-xl'>
        <NavLink
        to="/"
        >
            Home
        </NavLink>

        <NavLink
        to="/pastes">
            Pastes
        </NavLink>

    </div>
  )
}

export default Navbar