import React, { useContext } from 'react'
import { PlayerContext } from '../context/PlayerContext'

const SongItem = ({name,image,desc,id}) => {

  const {PlayWithId} = useContext(PlayerContext)

  return (
    <div onClick={() => PlayWithId(id)} className='min-w-44 p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26]'>
      <img className='' src={image} alt="" />
      <p className='font-bold mt-2 mb-1'>{name}</p>
      <p className='text-slate-200 text-sm'>{desc}</p>
    </div>
  )
}

export default SongItem
