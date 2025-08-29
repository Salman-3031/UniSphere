import React from 'react'
import Title from '../Title/Title'
import gallery_1 from '../../assets/Images/gallery-1.png'
import gallery_2 from '../../assets/Images/gallery-2.png'
import gallery_3 from '../../assets/Images/gallery-3.png'
import gallery_4 from '../../assets/Images/gallery-4.png'
import whiteArrow from '../../assets/Images/white-arrow.png'


const  galleries = [
    gallery_1, gallery_2, gallery_3, gallery_4
]

const Gallery = () => {
  return (
        <section className='' id='campus'>
            <div className="container text-white ">

                <Title subTitle="Gallery" title='Campus Photos' />

                <div className="programs-con grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                   {galleries.map((gallery, index)=>(
                    <div key={index} className='overflow-hidden h-80 bg-red-400'>
                        <img className='h-full object-cover w-full' src={gallery} alt="" />
                    </div>
                   ))}
                </div>
                  <div className='text-center mt-5'>
                     <button className='px-5 py-[6px] inline-flex gap-2 rounded-full items-center bg-btnColor active:gap-3 transition-all'>Explore More <img className='max-w-5' src={whiteArrow} alt="" /></button>
                  </div>
            </div>
        </section>
  )
}

export default Gallery