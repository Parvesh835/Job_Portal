import React from 'react'
import { Link } from 'react-router-dom'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { LogOut, User2 } from 'lucide-react';

const Navbar = () => {
  const user = false
  return (
    <div className=" text-white p-4 bg-gray-50">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16">
        <div>
          <h1 className="text-2xl text-black font-bold">Job<span className="text-[#f83002]">Portal</span></h1>
        </div>
        <div className='flex items-center gap-12'>
          {/* <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/jobs">Jobs</Link></li>
                    <li><Link to="/contact">Browse</Link></li>
                </ul> */}
          <ul className="flex font-medium items-center gap-5 text-black">
            <li>Home</li>
            <li>Jobs</li>
            <li>Browse</li>
          </ul>
          {
            !user ? (
              <div className='flex gap-2 items-center'>
                <Link to="/login"><Button variant="outline" className="text-black">Login</Button></Link>
                <Link to='/signup'><Button className="bg-[#6A38c2] hover:bg-[#5b30a6]" >Signup</Button></Link>
              </div>
            ) :
              <Popover>
                <PopoverTrigger render={<Avatar className="cursor-pointer">
                  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                </Avatar>}>
                  Open Popover
                </PopoverTrigger>
                <PopoverContent className="w-80">
                  <div className='flex gap-4  space-y-2'>
                    <Avatar className="cursor-pointer">
                      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    </Avatar>
                    <div>
                      <h4 className='font-medium'>Parvesh Sharma</h4>
                      <p className='text-sm text-muted-foreground'>
                        Lorem ipsum dolor sit amet.
                      </p>
                    </div>
                  </div>
                  <div className='flex my-2 w-fit items-center gap-2 cursor-pointer  text-gray-600'>
                    <User2 />
                    <Button variant="link">View Profile</Button>
                  </div>
                  <div className='flex  w-fit items-center gap-2 cursor-pointer  text-gray-600'>
                    <LogOut />
                    <Button variant="link">Logout</Button>
                  </div>
                </PopoverContent>
              </Popover>

          }

        </div>
      </div >
    </div >
  )
}

export default Navbar
