import AboutImg from '../Assests/about.png'
import CodingImg from "../Assests/Coding.jpg"
import Ecommerce from "../Assests/Ecommerce.jpg"
import './about.css'
import ScrollReveal from './ScrollRevel'

const About = () => {
    return (
        <>

            <section className='flex flex-col md:flex-row firstabout justify-around bg-secondary '>
                <div className='md:w-[40%] firstImg zoom-in'>
                    <img src={AboutImg} alt='firstProject' className='md:w-[313px] firstImg' />
                </div>
                <div className='md:w-[40%] flex justify-center'>
                    <div className='flex secondAbout flex-col justify-center'>
                        <h1 className='text-4xl bg-text border-b-2 mb-5 w-[170px] border-[#2d2b77] font-bold'>About me</h1>
                        <p className='text-white firstPara typewriter zoom-in'>I’m Muniyasamy M, a Front-End Developer skilled in React.js, JavaScript, HTML, CSS, and UI/UX design. I enjoy creating clean, responsive, and user-friendly web interfaces. I have built projects like a Real-Time Chat Application, Currency Converter, and a Business & Finance Web Template.
                            I’m currently growing my expertise in MERN stack and passionate about building modern, functional web applications.</p>
                    </div>
                </div>
            </section>

            {/* Projects */}
            <section className=' bg-secondary'>
                <div>
                    <ScrollReveal>
                        <h1 className='text-4xl bg-text text-center font-bold'>Recent Work</h1>
                        <p className='text-center text-white'>A Collection of Projects</p>
                    </ScrollReveal>
                </div>

                <div className=' aboutcsss'>
                    <div className='aboutcsss1'>
                        <ScrollReveal>
                            <h1 className='text-2xl bg-text font-bold'>Example Project</h1>
                            <p className='text-white aboutPara'> Elevate your online presence with a dynamic digital resume for Babun's
                                Business & Finance. Crafted with HTML, CSS, and Bootstrap, our webpage
                                showcases professionalism and modernity, seamlessly integrating sleek
                                design elements to present our services.</p>
                        </ScrollReveal>
                    </div>
                    <ScrollReveal>
                        <img className='secondtImg' alt='secondProject' style={{maxWidth:"300px"}} src={CodingImg} />
                    </ScrollReveal>
                </div>

            </section>
            <section className='flex flex-col md:flex-row firstabout justify-around bg-third'>
                <div className='md:w-[40%] firstImg'>
                    <ScrollReveal>
                        <img src={Ecommerce} alt='emcommerceImg' className=' thirdImg' />
                    </ScrollReveal>
                </div>
                <div className='md:w-[40%] flex justify-center'>
                    <div className='flex secondAbout flex-col justify-center'>
                        <ScrollReveal>
                            <h1 className='text-2xl bg-text border-[#2d2b77] font-bold'>Example Project</h1>
                            <p className='text-white firstPara'>A responsive and modern e-commerce application built using React.js and Redux for fast and smooth state management.
                                Users can browse products, view details, and manage their cart with ease.
                                Designed with a clean UI for a seamless shopping experience.</p>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

        </>

    )
}

export default About