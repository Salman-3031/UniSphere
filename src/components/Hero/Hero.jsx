import React from 'react'
import hero from '../../assets/Images/Hero.png'
import darkArrow from '../../assets/Images/dark-arrow.png'

const Hero = () => {
    return (
        <section className='hero-section text-white' id='hero'>
            <div className='container min-h-screen flex justify-center items-center pt-[90px] md:pt-0'>
                <div className="hero-info text-center max-w-[900px] space-y-4">
                    <h2 className=' text-2xl sm:text-3xl md:text-4xl font-semibold font-merienda '>We ensure better education for a better world</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa atque earum aperiam. Dicta hic, explicabo animi quisquam laudantium ex cupiditate, sapiente illum at, provident consequuntur?</p>
                    <button className='btn inline-flex gap-2  items-center active:gap-3 transition-all'>Explore More <img className='max-w-5' src={darkArrow} alt="" /></button>
                </div>
            </div>
        </section>
    )
}

export default Hero