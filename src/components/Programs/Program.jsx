import React from 'react'
import Title from '../Title/Title'
import program_1 from '../../assets/Images/program-1.png'
import program_2 from '../../assets/Images/program-2.png'
import program_3 from '../../assets/Images/program-3.png'
import program_icon_1 from '../../assets/Images/program-icon-1.png'
import program_icon_2 from '../../assets/Images/program-icon-2.png'
import program_icon_3 from '../../assets/Images/program-icon-3.png'

const programs = [
    {
        id: 1,
        image: program_1,
        icon: program_icon_1,
        programText: "Master Degree"
    },
    {
        id: 2,
        image: program_2,
        icon: program_icon_2,
        programText: "Master Degree"
    },
    {
        id: 3,
        image: program_3,
        icon: program_icon_3,
        programText: "Master Degree"
    }
]


const Program = () => {
    return (
        <section id='programs'>
            <div className="container text-white">

                <Title subTitle="Our Programs" title='What We Offer' />

                <div className="programs-con grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                    {programs.map((program) => (
                        <div key={program.id} className='aspect-square overflow-hidden relative group'>
                            <img src={program.image} alt="" />
                            <div className="bg-[linear-gradient(rgba(8,0,58,0.7),rgba(8,0,58,0.7))] caption absolute w-full h-full inset-0 flex justify-center items-center flex-col gap-2 pt-[900px] group-hover:pt-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                                <img className='max-w-16' src={program.icon} alt="" />
                                <h5 className='text-lg'>{program.programText}</h5>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Program