import { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from "../ui/label";
import { Input } from "../ui/input"
import { RadioGroup } from "../ui/radio-group"
import { Button } from "../ui/button"
import { Link, useNavigate } from 'react-router-dom';
import axios from "axios"
import { USER_API_END_POINT } from '../../Utils/contsamts';
import { toast } from '../ui/toast';

const Signup = () => {

    const [input, setInput] = useState({
            fullname: "",
            email: "",
            phoneNumber: "",
            password: "",
            role: "",
            file: ""
    });
    
    const navigate = useNavigate()
    
    const changeEventHandler = (e) => {
            setInput({...input, [e.target.name]:e.target.value})
        }
    
        const changeFileHandler = (e) => {
            setInput({...input, file:e.target.files?.[0]})
    }
    
    const SubmitHandler = async (e) => {
        e.preventDefault();

        const fullname = input.fullname.trim();
        const email = input.email.trim();
        const normalizedPhone = input.phoneNumber.replace(/[\s\-+()]/g, "");

        if (!fullname || !email || !normalizedPhone || !input.password || !input.role) {
            toast.error("Please fill in all required fields.");
            return;
        }

        if (!/^\d+$/.test(normalizedPhone)) {
            toast.error("Please enter a valid numeric phone number.");
            return;
        }

        try {
            const res = await axios.post(
                `${USER_API_END_POINT}/register`,
                {
                    fullname,
                    email,
                    phoneNumber: Number(normalizedPhone),
                    password: input.password,
                    role: input.role,
                },
                {
                    headers: {
                        "Content-Type": "application/json"
                    },
                    withCredentials: true,
                }
            );
            if (res.data.success) {
                toast.success(res.data.message || "Account created successfully");
                navigate("/login");
            }
        } catch (error) {
            console.log(error) 
            toast.error(error.response?.data?.message || error.message || "Signup failed");
        }
    }
    
    return (
        <div>
            <Navbar />
            <div className='flex items-center justify-center max-w-7xl mx-auto'>
                <form onSubmit={SubmitHandler} className='w-1/2 border-gray-200 rounder-md p-4 my-10'>
                    <h1 className='font-bold text-xl mb-5'>Sign up</h1>
                    <div className='my-2'>
                        <Label>Full Name</Label>
                        <Input
                            type="text"
                            value={input.fullname}
                            name="fullname"
                            onChange={changeEventHandler}
                            placeholder="Parvesh"
                        />
                    </div>
                    <div className='my-2'>
                        <Label>Email</Label>
                        <Input
                            type="email"
                            value={input.email}
                            name="email"
                            onChange={changeEventHandler}
                            placeholder="Parvesh@gmail.com"
                        />
                    </div>
                    <div className='my-2'>
                        <Label>Phone Number</Label>
                        <Input
                            type="tel"
                            value={input.phoneNumber}
                            name="phoneNumber"
                            onChange={changeEventHandler}
                            placeholder="9876543210"
                        />
                    </div>
                    <div className='my-2'>
                        <Label>Password </Label>
                        <Input
                            type="password"
                            value={input.password}
                            name="password"
                            onChange={changeEventHandler}
                            placeholder="*******"
                        />
                    </div>
                    <div className='flex justify-between items-center'>
                        <RadioGroup className="w-fit flex items-center gap-4 my-5">
                            <div className="flex items-center gap-3">
                                <Input
                                    id="r1"
                                    type="radio"
                                    name="role"
                                    value="student"
                                    checked={input.role === 'student'}
                                    onChange={changeEventHandler}
                                    className="cursor-pointer w-4 h-4"
                                />
                                <Label htmlFor="r1">Student</Label>
                            </div>
                            <div className="flex items-center gap-3">
                                <Input
                                    id="r2"
                                    type="radio"
                                    name="role"
                                    value="recruiter"
                                    checked={input.role === 'recruiter'}
                                    onChange={changeEventHandler}
                                    className="cursor-pointer w-4 h-4"
                                />
                                <Label htmlFor="r2">Recruiter</Label>
                            </div>
                        </RadioGroup>
                        <div className='flex items-center gap-2'>
                            <Label>Profile</Label>
                            <Input
                                accept="image/*"
                                type="file"
                                onChange={changeFileHandler}
                                className="cursor-pointer"
                            />
                        </div>
                    </div>
                    <Button type="submit" className="w-full my-4">Sign up</Button>
                    <span className='text-sm'>Already have an account? <Link to="/login" className='text-blue-600'>Login</Link></span>
                </form>
            </div>
        </div>
    )
}

export default Signup
