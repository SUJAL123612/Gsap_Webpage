import Link from "next/link";

export default function Navbar() {
    return (
        <>
            <nav className="text-white bg-orange-600 border border-transparent border-[1px] mb-8">
                <ul className="flex items-center ml-[100px] mt-8">
                    <div>
                        <img className="w-60 h-45 mt-[-50px] ml-[-50px]" src="fanta_logo.png" alt="logo"/>
                    </div>
                    <li className="inline-block mr-8 mb-8 ml-[150px] text-3xl font-sans text-white cursor-pointer hover:text-white/70"><Link href="#home">Home</Link></li>
                    <li className="inline-block mr-8 mb-8 text-3xl font-sans text-white cursor-pointer hover:text-white/70"><Link href="#about">About</Link></li>
                    <li className="inline-block mr-8 mb-8 text-3xl font-sans text-white cursor-pointer hover:text-white/70"><Link href="#products">Products</Link></li>
                    <li className="inline-block mr-8 mb-8 text-3xl font-sans text-white cursor-pointer hover:text-white/70"><Link href="#services">Services</Link></li>
                    <li className="inline-block mr-8 mb-8 text-3xl font-sans text-white cursor-pointer hover:text-white/70"><Link href="#contact">Contact</Link></li>
                </ul>
            </nav>
        </>
    );
}
