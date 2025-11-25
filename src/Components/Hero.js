import HeroImg from "../Assests/Hero.png"
import { AiOutlineLinkedin } from "react-icons/ai";
import { AiOutlineGithub } from "react-icons/ai";
import { AiOutlineFacebook } from "react-icons/ai";
import { MdOutlineCloudDownload } from "react-icons/md";


const Hero = () => {
    return (
        <section className='flex flex-col md:flex-row px-5 py-32 bg-primary justify-around font-sans'>
            <div className="flex flex-col gap-5">
                <div className='flex flex-col'>
                    <h1 className='md:w-[90%] text-white text-4xl firstAnime slide-left'>Hi,<br /> Im <span className='text-white fade-in'> Muniyasamy M </span>
                        <p className='text-2xl bg-text'>Im a Frontend Developer</p></h1>
                    <a href="https://drive.google.com/drive/u/0/folders/1qHY7VF6G1xWF9xAg5e1oHT9nQOKO50bZ_tpFnvTun0-OdXxqkkrAw-J7HTn7HqaZ4MtW1Vj6" style={{ display: "flex" }} className="text-blue-50 download" target="blank" rel="noopener noreferrer"> <MdOutlineCloudDownload />Download Resume</a>
                </div>
                <div className="flex gap-9 icon-left">
                    <a href="https://linkedin.com/in/muniyasamy-m-9240992bb" target="blank" rel="noopener noreferrer">
                        <AiOutlineLinkedin className="text-white iconImg" size={35} />
                    </a>
                    <a href="https://github.com/dashboard" target="blank" rel="noopener noreferrer">
                        <AiOutlineGithub className="text-white hover:underline underline-offset-4 iconImg" size={35} />
                    </a>
                    <AiOutlineFacebook className="text-white hover:underline underline-offset-4 iconImg" size={35} />
                </div>
                <button
                    className="contactBtn"
                    onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" }, console.log(document.getElementById("contact")))}
                >
                    Contact ME
                </button>
            </div>
            <img className='md:w-1/3 slide-left' alt="firstImage" src={HeroImg} />
        </section>
    )
}

export default Hero