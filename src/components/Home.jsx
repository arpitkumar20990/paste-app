import React, { useEffect } from 'react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addTopastes, updateToPastes } from '../redux/pasteSlice';

const Home = () => {
const [title , setTitle] = useState('');
const [value, setValue] = useState('');
const [searchParams, setSearchParams] = useSearchParams();
const pasteId = searchParams.get("pasteId");

const dispatch =  useDispatch();
const allPastes = useSelector((state)=> state.paste.pastes);

useEffect(() => {
        if(pasteId){
            const paste = allPastes.find((p) => p._id === pasteId);
            setTitle(paste.title);
            setValue(paste.content);
        }
      
    }, [pasteId])


function createPaste(){
    const paste = {
        title: title,
        content : value,
        _id: pasteId || Date.now().toString(36),
        createdAt : new Date().toISOString(),
    }
    

    if(pasteId){
        dispatch(updateToPastes(paste));

    }
    else{
        dispatch(addTopastes(paste));
    }

    // after creation and updation 
     setTitle('');
     setValue('');
     setSearchParams({});

}

  return (
   <div>
         <div className='flex flex-row gap-8 place-content-between '>
        <input 
        className='p-2 bg-gray-500 rounded-xl mt-2 w-[85%] font-bold text-[18px] pl-4'
        type="text"
        placeholder='enter the title'
        value = {title}
        onChange ={(e) => setTitle(e.target.value)}
        />

        <button 
        onClick={createPaste}
        className='p-2 rounded-xl mt-2'>
            {
                pasteId ? "Update My Paste" : "Create My Paste"
            }
        </button>

    </div>

    <div className='mt-8  '>
            <textarea className='bg-gray-700 rounded-xl min-w-[800px] p-4'
                value={value}
                placeholder='enter contet here....'
                onChange={(e) => setValue(e.target.value)}
                rows = {18}
            
            />

    </div>

   </div>
  )
}

export default Home