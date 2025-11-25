import { useState } from "react"
import "../App.css"
import { Bars3Icon } from '@heroicons/react/24/solid';
import Icon from '../Assests/Icon.png'

const Header = () => {

    const [menu, setMenu] = useState(false)

    return (
        <header className="flex justify-between  px-5 py-3 bg-primary">
            <a className="font-bold text-white" href='#'><img src={Icon} alt="mainLogo" style={{width:"50px", height:"50px"}} /></a>
            <nav className="hidden md:block">
                <ul className='flex text-white'>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#about">Projects</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
            {
                menu && (
                    <nav className="block md:hidden">
                        <ul className='flex flex-col mobileNav text-white'>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#about">Projects</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </nav>
                )
            }

            <button onClick={() => setMenu(!menu)} className="block md:hidden"><Bars3Icon className="text-white h-5" /></button>
        </header>
    )
}

export default Header