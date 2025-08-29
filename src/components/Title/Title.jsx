import React from 'react'

const Title = ({subTitle, title}) => {
  return (
    <div className=' text-center space-y-1 my-5  md:my-7'>
        <h5 className='text-btnColor text-xl'>{subTitle}</h5>
        <h2 className='text-3xl text-slate-800 font-bold'>{title}</h2>
    </div>
  )
}

export default Title