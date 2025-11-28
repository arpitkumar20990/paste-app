import React, { useEffect } from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useSearchParams } from 'react-router-dom';
import { addTopastes, updateToPastes } from '../redux/pasteSlice';
import copy from '../assets/copy.png';
import toast from 'react-hot-toast';

const ViewPaste = () => {
const {id} = useParams();
const allPastes =  useSelector((state) => state.paste.pastes);
const paste =  allPastes.filter((p) => p._id == id)[0];

  return (
    <div>

       <div className='flex flex-row gap-8 place-content-between '>
        <input 
        className='p-2 bg-gray-500 rounded-xl mt-2 w-[100%] pl-4 font-bold text-[20px]'
        type="text"
        placeholder='enter the title'
        value = {paste.title}
        disabled
        onChange ={(e) => setTitle(e.target.value)}
        />

        {/* <button 
        onClick={createPaste}
        className='p-2 rounded-2xl mt-2'>
            {
                pasteId ? "Update My Paste" : "Create My Paste"
            }
        </button> */}

    </div>

    <div className='mt-8'>
            <div className='bg-gray-700 min-w-[800px] flex justify-end p-2'>
                <img onClick={() => {
                      navigator.clipboard.writeText(paste?.content)
                      toast.success('Copied to clipboard')
                    }} className='w-5 cursor-pointer' src={copy}/>
            </div>
            <textarea className='bg-gray-800 min-w-[800px] p-4 '
                value={paste.content}
                placeholder='enter contet here....'
                disabled
                onChange={(e) => setValue(e.target.value)}
                rows = {18}
            
            />

    </div>

   </div>

      
   
  )
}

export default ViewPaste