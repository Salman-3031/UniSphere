import React from 'react'
import user1 from '../../assets/Images/user-1.png'
import user2 from '../../assets/Images/user-2.png'
import user3 from '../../assets/Images/user-3.png'
import user4 from '../../assets/Images/user-4.png'

import Slider from "react-slick";
import Title from '../Title/Title'
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

const testimonials = [
    { id: 1, image: user1, name: 'Emily Williams', designation: 'Edusity, USA', message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, saepe? Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, saepe?  " },
    { id: 2, image: user2, name: 'JackSon Williams', designation: 'Edusity, USA', message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, saepe? Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, saepe?  " },
    { id: 3, image: user3, name: 'JackSon Williams', designation: 'Edusity, USA', message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, saepe? Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, saepe?  " },
    { id: 4, image: user4, name: 'JackSon Williams', designation: 'Edusity, USA', message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, saepe?  Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, saepe?  " },
]

const Testimonial = () => {

    var settings = {
        dots: true,
        infinite: true,
        speed: 2000,
        slidesToShow: 2,
        slidesToScroll: 1,
        autoplay: true,   
        autoplaySpeed: 3000,      
        cssEase: "linear",
        arrow: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow:1,
                    slidesToScroll: 1,
                    arrows: false,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow:1,
                    slidesToScroll: 1,
                    arrows: false,
                }
            },
          
        ]
    }
    return (
        <section className='' id='testimonials'>
            <div className="container">
                <Title subTitle="Testimonials" title="What Students Says"/>

                <div className="testimonial-con lg:container ">
                    <Slider {...settings}>
                        {testimonials.map((testimonial) => (
                            <div key={testimonial.id} className='singelTestimonial hover:shadow p-5 hover:shadow-[#00000033] space-y-2 '>

                                <div className="top flex gap-3 items-center flex-col sm:flex-col justify-center ">
                                    <img className='w-16 h-16 rounded-full border-[2px] border-btnColor' src={testimonial.image} alt="" />
                                    <div className='text-center'>
                                        <h4 className='text-xl font-medium'>{testimonial.name}</h4>
                                        <p className='text-slate-700'>{testimonial.designation}</p>
                                    </div>
                                </div>

                                <div className="message text-center">
                                    <p className='text-gray-900'>{testimonial.message}</p>
                                </div>

                            </div>
                        ))}
                    </Slider>
                </div>

            </div>
        </section>
    )
}

export default Testimonial