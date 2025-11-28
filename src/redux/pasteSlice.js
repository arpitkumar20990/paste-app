import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

const initialState = {
    pastes: localStorage.getItem("pastes")
    ? JSON.parse(localStorage.getItem("pastes"))
    :[]
}

const pasteSlice = createSlice({
  name: 'pastes',
  initialState,
  reducers: {


    addTopastes : (state, action) => {
      const paste = action.payload;
      state.pastes.push(paste);
      localStorage.setItem("pastes",JSON.stringify(state.pastes));
      toast.success('Paste created successfully');
    },


    updateToPastes : (state, action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((item)=>item._id===paste._id);
      localStorage.setItem("pastes",JSON.stringify(state.pastes));
      toast.success('Updated paste');
    },


    resetAllPastes: (state, action) => {
      state.pastes = [];
      localStorage.removeItem("paste");
    },


    removeFromPastes : (state, action) => {
      const pasteId = action.payload;

      console.log(pasteId);

      const index = state.pastes.findIndex((item)=>item._id===pasteId);

      if(index>=0){
        state.pastes.splice(index,1);
      localStorage.setItem("pastes",JSON.stringify(state.pastes));
      toast.success('Paste deleted');
      }
    },
  },
})

export const { addTopastes, updateToPastes, resetAllPastes, removeFromPastes } = pasteSlice.actions
export default pasteSlice.reducer