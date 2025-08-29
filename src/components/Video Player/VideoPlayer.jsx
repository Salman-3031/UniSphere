import React, { useRef, useState } from 'react'
import Video from '../../assets/1670040626292.mp4'


const VideoPlayer = ({ playState, setplayState }) => {
    const player = useRef(null)
    const closePlayer = (e) =>{
        if(e.target === player.current){
            setplayState(false)
        }
    }
    return (
        <div>
            {playState && (
                <div onClick={closePlayer} ref={player} className="container fixed inset-0 flex justify-center items-center bg-[#000000ec] z-50">

                    <video className='md:w-[80%] w-full' src={Video} autoPlay muted controls></video>
                </div>
            )}

        </div>
    )
}

export default VideoPlayer