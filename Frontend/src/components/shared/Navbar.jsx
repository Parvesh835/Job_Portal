import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
      <div className="bg-white text-white p-4">
          <div>
              <div>
                <h1 className="text-2xl text-black font-bold">Job<span className="text-[#f83002]">Portal</span></h1>
              </div>
              <div>
                 {/* <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/jobs">Jobs</Link></li>
                    <li><Link to="/contact">Browse</Link></li>
                </ul> */}
                <ul className="flex font-medium items-center gap-5">
                    <li>Home</li>
                    <li>Jobs</li>
                    <li>Browse</li>
                 </ul>
            </div>
          </div>
          
    </div>
  )
}

export default Navbar
