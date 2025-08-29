import React from 'react'
import aboutImg from '../../assets/Images/about.png'
import playIcon from '../../assets/Images/play-icon.png'

const About = ({setplayState}) => {
  return (
    <section className='mt-20 mb-5 ' id='about'>
            <div className="container text-black">

                <div className="about-con grid grid-cols-1 sm:grid-cols-3 gap-5">
                 <div className="left overflow-hidden h-80 col-span-1 relative order-2 sm:order-1">
                    <img className='h-full object-cover w-full' src={aboutImg} alt="" />
                    <img onClick={()=> setplayState(true)} className='absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] max-w-14 sm:max-w-20 cursor-pointer' src={playIcon} alt="" />
                 </div>
                 <div className="right col-span-2 space-y-3 order-1 sm:order-2">
                    <h5 className='text-xl text-btnColor '>About University</h5>
                    <h2 className='text-3xl text-slate-800 font-medium'>Nurturing Tomorrow's Leaders Today</h2>
                    <p className='text-slate-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime, veniam dolorum quasi odio placeat accusantium officia optio soluta repudiandae? Illum! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Distinctio, voluptate.</p>
                    <p className='text-slate-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime, veniam dolorum quasi odio placeat accusantium officia optio soluta repudiandae? Illum! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt, expedita.</p>
                    <p className='text-slate-700'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime, veniam dolorum quasi odio placeat accusantium officia optio soluta repudiandae? Illum!</p>
                 </div>
                </div>
            </div>
        </section>
  )
}

export default About