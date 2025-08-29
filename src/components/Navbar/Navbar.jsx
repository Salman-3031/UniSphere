import React, { useEffect, useState } from 'react'
import logo from '../../assets/Images/logo.png'
import { Link } from 'react-scroll'
import menu_icon from '../../assets/Images/menu-icon.png'

const Navbar = () => {
  const [sticky, setSticky] = useState(false)
  const [menuLink, setmenuLink] = useState(false)

  const handleMenuLinks = ()=>{
    setmenuLink(!menuLink)
  }
  window.addEventListener('scroll',()=>{
    window.scrollY > 100 ? setSticky(true) : setSticky(false)
  })

  // useEffect(() => {
  // }, [])
  
  return (
  //  <header className={`text-white fixed w-full transition-all  z-50 ${sticky && 'bg-btnColor' }`}>
  //    <div className='container  flex justify-between items-center py-5 gap-1'>
  //       <img className='max-w-28' src={logo} alt="Logo" />
  //      <nav className='hidden md:block'>
  //        <ul className='flex gap-5 items-center'>
  //           <li><Link to='hero' duration={500} offset={0} smooth={true}>Home</Link></li>
  //           <li><Link to='programs' duration={500} offset={-100} smooth={true}>Programs</Link></li>
  //           <li><Link to='about' duration={500} offset={-100} smooth={true}>About</Link></li>
  //           <li><Link to='campus' duration={500} offset={-100} smooth={true}>Campus</Link></li>
  //           <li><Link to='testimonials' duration={500} offset={-100} smooth={true}>Testimonials</Link></li>
  //           <li className='btn'><Link to='contact' duration={500} smooth={true} offset={0}>Contact</Link></li>
  //       </ul>
  //      </nav>
  //       <div className="bar md:hidden ">
  //           ❌
  //       </div>
  //   </div>
  //  </header>




  // <header className={`text-white fixed w-full transition-all  z-50 ${sticky && 'bg-btnColor' }`}>
  //    <div className='container  flex justify-between items-center py-5 gap-1'>
  //       <img className='max-w-28' src={logo} alt="Logo" />
  //    {menuLink ? (
  //       <nav className={`fixed w-1/2 bg-btnColor h-screen bottom-0 top-0 py-32 right-0  duration-500 transition-transform `}>
  //        <ul className='flex-col  text-center space-y-3 px-5 md:flex gap-5 items-center '>
  //           <li className=''><Link onClick={()=>setmenuLink(!menuLink)} to='hero' duration={500} offset={0} smooth={true}>Home</Link></li>
  //           <li ><Link onClick={()=>setmenuLink(!menuLink)} to='programs' duration={500} offset={-100} smooth={true}>Programs</Link></li>
  //           <li><Link onClick={()=>setmenuLink(!menuLink)} to='about' duration={500} offset={-100} smooth={true}>About</Link></li>
  //           <li><Link onClick={()=>setmenuLink(!menuLink)} to='campus' duration={500} offset={-100} smooth={true}>Campus</Link></li>
  //           <li><Link onClick={()=>setmenuLink(!menuLink)} to='testimonials' duration={500} offset={-100} smooth={true}>Testimonials</Link></li>
  //           <li className='btn'><Link onClick={()=>setmenuLink(!menuLink)} to='contact' duration={500} smooth={true} offset={0}>Contact</Link></li>
  //       </ul>
  //      </nav>
  //    ):(
  //       <nav className='hidden md:block'>
  //        <ul className='px-5 md:flex gap-5 items-center '>
  //           <li className=''><Link to='hero' duration={500} offset={0} smooth={true}>Home</Link></li>
  //           <li><Link to='programs' duration={500} offset={-100} smooth={true}>Programs</Link></li>
  //           <li><Link to='about' duration={500} offset={-100} smooth={true}>About</Link></li>
  //           <li><Link to='campus' duration={500} offset={-100} smooth={true}>Campus</Link></li>
  //           <li><Link to='testimonials' duration={500} offset={-100} smooth={true}>Testimonials</Link></li>
  //           <li className='btn'><Link to='contact' duration={500} smooth={true} offset={0}>Contact</Link></li>
  //       </ul>
  //      </nav>
  //    )}
  //       <div className="bar md:hidden relative z-50" onClick={handleMenuLinks}>
  //         <img className='w-7' src={menu_icon} alt="" />
  //       </div>
  //   </div>
  //  </header>
  // )


   <header className={`text-white fixed w-full transition-all  z-50 ${sticky && 'bg-btnColor' }`}>
     <div className='container  flex justify-between items-center py-5 gap-1'>
        <img className='max-w-28' src={logo} alt="Logo" />
    {/* Desktop Menu  */}
        <nav className='hidden md:block'>
         <ul className='px-5 flex gap-5 items-center '>
            <li className=''><Link onClick={()=>setmenuLink(!menuLink)} to='hero' duration={500} offset={0} smooth={true}>Home</Link></li>
            <li className=''><Link onClick={()=>setmenuLink(!menuLink)} to='programs' duration={500} offset={-100} smooth={true}>Programs</Link></li>
            <li><Link onClick={()=>setmenuLink(!menuLink)} to='about' duration={500} offset={-100} smooth={true}>About</Link></li>
            <li><Link onClick={()=>setmenuLink(!menuLink)} to='campus' duration={500} offset={-100} smooth={true}>Campus</Link></li>
            <li><Link onClick={()=>setmenuLink(!menuLink)} to='testimonials' duration={500} offset={-100} smooth={true}>Testimonials</Link></li>
            <li className='btn'><Link onClick={()=>setmenuLink(!menuLink)} to='contact' duration={500} smooth={true} offset={0}>Contact</Link></li>
        </ul>
       </nav>


     {/* mobile Menu  */}
        <nav className={`${menuLink ? 'md:hidden fixed w-1/2 bottom-0 top-0 right-0 bg-btnColor h-screen  py-32   duration-500 transition-all ': "md:hidden fixed w-1/2 bottom-0 top-0 -right-96 bg-btnColor h-screen  py-32   duration-500 transition-all "} `}>
         <ul className='flex-col  text-center space-y-3 px-5 md:flex gap-5 items-center '>
            <li className=''><Link onClick={()=>setmenuLink(!menuLink)} to='hero' duration={500} offset={0} smooth={true}>Home</Link></li>
            <li ><Link onClick={()=>setmenuLink(!menuLink)} to='programs' duration={500} offset={-100} smooth={true}>Programs</Link></li>
            <li><Link onClick={()=>setmenuLink(!menuLink)} to='about' duration={500} offset={-100} smooth={true}>About</Link></li>
            <li><Link onClick={()=>setmenuLink(!menuLink)} to='campus' duration={500} offset={-100} smooth={true}>Campus</Link></li>
            <li><Link onClick={()=>setmenuLink(!menuLink)} to='testimonials' duration={500} offset={-100} smooth={true}>Testimonials</Link></li>
            <li className='btn'><Link onClick={()=>setmenuLink(!menuLink)} to='contact' duration={500} smooth={true} offset={0}>Contact</Link></li>
        </ul>
       </nav>
        <div className="bar md:hidden relative z-50" onClick={handleMenuLinks}>
          <img className='w-7' src={menu_icon} alt="" />
        </div>
    </div>
   </header>
  )
}

export default Navbar