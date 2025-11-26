import '../about.css'
import './contact.css'
import { AiOutlinePhone } from "react-icons/ai";
import { IoMailOutline } from "react-icons/io5";
import { IoLocationOutline } from "react-icons/io5";
import { AiOutlineGithub } from "react-icons/ai";
import { AiOutlineLinkedin } from "react-icons/ai";
import { AiOutlineFacebook } from "react-icons/ai";
import { useEffect, useState } from 'react';
import axios from 'axios'
import ScrollReveal from '../ScrollRevel';
import Swal from 'sweetalert2'

const Contact = () => {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState("");

    useEffect(() => {
        axios.get(`${process.env.REACT_APP_BACKEND_URL}/user`)
            .then((res => console.log(res.data)))
            .catch((err) => { console.log({ message: err.message }) })
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (name === "" || email === "" || message === "") {
            alert("Please fill the box");
            return;
        }
        try {
            const res = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/user`, {
                name, email, message
            })
            console.log(res.data)
            setName("");
            setEmail("");
            setMessage("");
        }
        catch (err) {
            console.log({ message: err.message })
        }
        Swal.fire({
            title: "Message sent successfully",
            icon: "success",
            draggable: true
        });
    }



    return (
        <section className='bg-third contactThird'>
            <h1 className='text-4xl text-white bg-text font-bold mb-10 text-center'>Contact</h1>
            <ScrollReveal>
                <div className='flex contactFirst'>
                    <div className='contact'>
                        <h1 className="font-bold text-2xl px-7" style={{ color: "#79e6f3" }}>Drop me a message</h1>
                        <p className='text-white px-7'>A fast and responsive e-commerce web application built with React and Redux, designed to deliver a smooth and user-friendly shopping experience. Users can browse products, view detailed information, manage their cart, and proceed through a clean checkout flow.</p>
                        <div className='icon1'>
                            <div className='iconBox'>
                                <AiOutlinePhone className='iconss' />
                                <p className='text-white'>9159215189</p>
                            </div>
                            <div className='iconBox'>
                                <IoMailOutline className='iconss' />
                                <p className='text-white'>muniyasamy13801@gmail.com</p>
                            </div>
                            <div className='iconBox'>
                                <IoLocationOutline className='iconss' />
                                <p className='text-white'>Coimbatore</p>
                            </div>
                        </div>
                    </div>
                    <form className='formbox' onSubmit={handleSubmit}>
                        <label>Name</label>
                        <input className='inpbox' type='text' value={name} onChange={(e) => { setName(e.target.value) }} placeholder='Enter you Name' />
                        <label>Mail</label>
                        <input className='inpbox' type='email' value={email} onChange={((e) => { setEmail(e.target.value) })} placeholder='Enter your Email' />
                        <label>Message</label>
                        <input className='inpbox' type='text' value={message} onChange={(e) => { setMessage(e.target.value) }} placeholder='How can I help you?' />
                        <button type='submit'>Submit</button>
                    </form>
                </div>
            </ScrollReveal>

            <hr className='hori'></hr>
            <div className='footer'>
                <h1>2025-Muniyasamy M, All rights reserved</h1>
                <div className="flex gap-9 ">
                    <a href="https://linkedin.com/in/muniyasamy-m-9240992bb" target="blank" rel="noreferrer">
                        <AiOutlineLinkedin className="text-white iconImg" size={35} />
                    </a>
                    <a href="https://github.com/dashboard" target="blank">
                        <AiOutlineGithub className="text-white hover:underline underline-offset-4 iconImg" size={35} />
                    </a>
                    <AiOutlineFacebook className="text-white iconImg" size={35} />
                </div>
            </div>
        </section>
    )
}

export default Contact