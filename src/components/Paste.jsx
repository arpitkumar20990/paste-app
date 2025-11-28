import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import edit from '../assets/edit.png';
import view from '../assets/view.png';
import share from '../assets/share.png';
import deleteit from '../assets/delete.png';
import copy from '../assets/copy.png';


const Paste = () => {

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    const day = String(d.getDate()).padStart(2, '0');
    const month = d.toLocaleString('en-GB', { month: 'long' });
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  }


  const [searchTerm, setSearchTerm] = useState('');
  const pastes = useSelector(
    (state) => state.paste.pastes);


  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) => paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  async function handleShare(pasteId) {
    const url = `${window.location.origin}/pastes/${pasteId}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Paste', text: 'Check out this paste', url });
      } catch (err) {

      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        toast.success('Link copied to clipboard');
      } catch (err) {
        toast.error('Failed to copy link');
      }
    }
  }

  return (
    <div>
      <input
        className='p-4 bg-gray-600 rounded-xl mt-2 w-[100%] pl-4 '
        type="serach"
        placeholder='Search here..'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

       <div className='font-bold text-5xl mt-4'>
        All Pastes
      </div>

      <div className='flex flex-col min-w-[800px] gap-5 mt-5'>
        {
          filteredData.length > 0 &&
          filteredData.map(
            (paste) => {
              return (

                <div key={paste._id}>
                  <div className="border rounded-lg p-4 flex justify-between items-start shadow-sm h-[15vh]">
                    
                  <div className='max-w-[500px] '>
                  <div className='text-2xl font-bold'>
                    {paste.title}
                  </div>

                  <div>
                    {paste.content.substring(0,81)}....
                  </div>
                  </div>

                  <div>

                  <div className='flex flex-row gap-4 place-content-evenly mb-2'>

                    <button >
                      <a href={`/?pasteId=${paste?._id}`}><img className='w-[20px]' src={edit}/></a>
                    </button>
                    <button>
                      <a href={`/pastes/${paste?._id}`}><img className='w-[20px]' src={view}/></a>
                    </button>
                    <button onClick={() => handleShare(paste?._id)}>
                      <img className='w-[20px]' src={share}/>
                    </button>
                    <button onClick={() => handleDelete(paste?._id)}>
                      <img className='w-[20px]' src={deleteit}/>
                    </button>
                    <button onClick={() => {
                      navigator.clipboard.writeText(paste?.content)
                      toast.success('Copied to clipboard')
                    }}>
                      <img className='w-[20px]' src={copy}/>
                    </button>
                  </div>

                  <div>
                    {formatDate(paste.createdAt)}
                  </div>

                  </div>

                  </div>

                </div>
              )
            }
          )

        }
      </div>

    </div>
  )
}

export default Paste