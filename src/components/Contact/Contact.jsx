import React from 'react'
import Title from '../Title/Title'
import msg_icon from '../../assets/Images/msg-icon.png'
import mail_icon from '../../assets/Images/mail-icon.png'
import phone_icon from '../../assets/Images/phone-icon.png'
import location_icon from '../../assets/Images/location-icon.png'
import whiteArrow from '../../assets/Images/white-arrow.png'

const Contact = () => {
    const [result, setResult] = React.useState("");

      const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", import.meta.env.VITE_CONTACT_API_KEY);

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("Form Submitted Successfully");
            event.target.reset();
        } else {
            console.log("Error", data);
            setResult(data.message);
        }
    };
     setTimeout(() => {
        setResult('')
    }, 10000);
   


    return (
        <section className='pt-5 py-20' id='contact'>
            <div className="container">
                <Title subTitle='Contact Us' title='Get in touch' />

                <div className="contact-con grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="contact-left space-y-3">
                        <div className='flex items-center gap-3'>
                            <h2 className='text-3xl font-medium'>Send Us a Message </h2>
                            <img className=' w-10 ' src={msg_icon} alt="" />
                        </div>
                        <p className='line-clamp-4 text-slate-800'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloremque recusandae vero non error voluptatum iure sint repudiandae porro deserunt, reiciendis corrupti, atque inventore dignissimos cupiditate similique nulla, libero repellendus. Consequatur maxime odio quaerat quas. Porro vel quod dolorem ipsa, distinctio nesciunt quis enim qui iure tenetur, rerum assumenda totam facere nulla unde. Dignissimos, quod consequatur.</p>
                        <div className='flex gap-3 items-center'>
                            <img className='w-5 sm:w-7' src={mail_icon} alt="" />
                            <h5 className='text-slate-900 text-lg'>salman5223031@gmail.com</h5>
                        </div>
                        <div className='flex gap-3 items-center'>
                            <img className='w-5 sm:w-7' src={phone_icon} alt="" />
                            <h5 className='text-slate-900 text-lg'>03485223031</h5>
                        </div>
                        <div className='flex gap-3 items-center'>
                            <img className='w-5 sm:w-7' src={location_icon} alt="" />
                            <h5 className='text-slate-900 text-lg'>Mohalla kata khel, sangota swat</h5>
                        </div>
                    </div>
                    <div className="contact-right ">
                        <form onSubmit={onSubmit} className='space-y-3'>
                            <div>
                                <label htmlFor="">Your Name</label>  <br />
                                <input className='w-full px-3 py-1 border border-blue-500' type="text" name="name" id="" placeholder='Enter Your Name' required />
                            </div>
                            <div>
                                <label htmlFor="">Phone No</label><br />
                                <input className='w-full px-3 py-1 border border-blue-500' type="tel" name="phone" id="" placeholder='Enter Your Name' pattern='[0-9]{11}' required  title="Phone number must be exactly 11 digits"/>
                            </div>
                            <div>
                                <label htmlFor="">Write Your Message here..</label><br />
                                <textarea className='w-full px-3 py-1 resize-none border border-blue-500' name='message' placeholder='Enter Your message' ></textarea>
                            </div>
                            <div className='text-start mt-5 '>
                                <button  type='submit' className='px-5 py-[6px] text-white inline-flex gap-2 rounded-full items-center bg-btnColor active:gap-3 transition-all '>Submit<img className='max-w-5' src={whiteArrow} alt="" /></button>
                            </div>
                             <span className='pt-3 text-btnColor'>{result}</span>
                        </form>
                    </div>


                </div>
            </div>

        </section>
    )
}

export default Contact