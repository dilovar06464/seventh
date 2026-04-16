import React, { useState } from 'react'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

import call from '../assets/Images/call.png'
import img2 from '../assets/Images/Frame 295.png'
import img3 from '../assets/Images/Frame 296.png'
import img4 from '../assets/Images/Frame 299.png'
import img5 from '../assets/Images/Frame 300.png'
import img6 from '../assets/Images/Frame 301.png'
import img7 from '../assets/Images/Frame 302.png'
import img8 from '../assets/Images/Frame 303.png'
import img9 from '../assets/Images/Frame 304.png'
import img10 from '../assets/Images/Frame 305.png'
import img11 from '../assets/Images/Frame 306.png'
import img12 from '../assets/Images/Frame 307.png'
import { Input } from '@mui/material';
import Modal from './Modal/Modal';

export default function Crud() {
    const [elements, setElements]=useState([
        {
            id:1,
            avatar:call,
            name:"High-Back Bench",
            price:"$9,99"
    },
     {
            id:2,
            avatar:img2,
            name:"Albany Table",
            price:"$79,99"
    },
     {
            id:3,
            avatar:img3,
            name:"Accent Chair",
            price:"$25,99"
    },
     {
            id:4,
            avatar:img4,
            name:"Wooden Table",
            price:"$45,99"
    },
     {
            id:5,
            avatar:img5,
            name:"Dining Table",
            price:"$6,99"
    },
     {
            id:6,
            avatar:img6,
            name:"Sofa Set",
            price:"$69,99"
    },
     {
            id:7,
            avatar:img7,
            name:"Modern Bookshelf",
            price:"$8,99"
    },
     {
            id:8,
            avatar:img8,
            name:"Emperor Bed",
            price:"$21,99"
    },
     {
            id:9,
            avatar:img9,
            name:"Utopia Sofa",
            price:"$36,99"
    },
    {
            id:10,
            avatar:img10,
            name:"Entertainment Center",
            price:"$29,99"
    },
     {
            id:11,
            avatar:img11,
            name:"Albany Sectional",
            price:"$10,99"
    },
     {
            id:12,
            avatar:img12,
            name:"Leather Sofa",
            price:"$9,99"
    },
]) 

const [name, setName]= useState("")
const [price, setPrice]= useState("")
const [avatar, setAvatar]= useState("")
const [nameEdit, setNameEdit]= useState("")
const [priceEdit, setPriceEdit]= useState("")
const [avatarEdit, setAvatarEdit]= useState("")

const [open, setOpen] = useState(false)
const [openEdit, setOpenEdit]=useState(false)

const [idx, setIdx]=useState(null)



const deleteUser =(id)=>{
    setElements(elements.filter((item)=> item.id != id));
}

const addUser =()=>{
    let newElem = {
        id:Date.now(),
        avatar:avatar,
        name:name,
        price:price
    };
    setElements([...elements, newElem]);
    setOpen(false)
    
}

function openModalEdit(element){
    setOpenEdit(true)
    setAvatarEdit(element.avatar)
    setNameEdit(element.name)
    setPriceEdit(element.price)
    setIdx(element.id)
    
}
function editUser(){
    let newElements=elements.map((el)=>{
        if (el.id === idx){
            return {
                ...el,
                avatar:avatarEdit,
                name:nameEdit,
                price:priceEdit
            };
        }
        return el;
    }) ;
    setElements(newElements);
    setOpenEdit(false);
}
  return (
    <div className='bg-[#E9DBDB]'>
      
            <Modal 
            handleClick={addUser}
            handleClose={()=>setOpen(false)}
            open={open} title="Add Modal">
<Input value={avatar} 
           onChange={(e)=>setAvatar(e.target.value)} 
           /><br/>
            <Input value={name} 
            onChange={(e)=>setName(e.target.value)} 
            /><br/>
            <Input value={price} 
            onChange={(e)=>setPrice(e.target.value)} 
            /><br/><br/>
            </Modal>

                        <Modal 
            handleClick={editUser}
            handleClose={()=>setOpenEdit(false)}
            open={openEdit} title="Edit Modal">
<Input value={avatarEdit} 
           onChange={(e)=>setAvatarEdit(e.target.value)} 
           /><br/>
            <Input value={nameEdit} 
            onChange={(e)=>setNameEdit(e.target.value)} 
            /><br/>
            <Input value={priceEdit} 
            onChange={(e)=>setPriceEdit(e.target.value)} 
            /><br/><br/>
            </Modal>

     <div className='pt-[100px] px-[170px] w-[1430px] flex gap-10 flex-wrap justify-center'>
        {
            elements.map((element) =>(
                <div key={element.id} className='w-[310px] text-center'>
                    <img src={element.avatar} alt="" />
                    <p className='text-[#00000061] font-bold'>{element.name}</p>
                    <h1>{element.price}</h1>
                    <div className='flex justify-center gap-7 mt-[15px]'>

                     <Stack  spacing={2} direction="row"><br/>
      <Button variant="contained" onClick={()=>deleteUser(element.id)}>Delete</Button><br/>
    </Stack>

                  <Stack  spacing={2} direction="row"><br/>
      <Button variant="contained"
      onClick={()=>openModalEdit(element)} 
      >Edit</Button><br/>
    </Stack>
                    </div>
                    
                </div>
            ))
        }

        
        </div> 
        <div className='flex justify-center mt-[50px]'>
  <Stack spacing={2} direction="row">
      <Button variant="contained" onClick={()=>setOpen(true)}>Add</Button>
    </Stack>
        </div>
       
        
    </div>
  )
}
