import { Button } from '@mui/material'
import React, { Children } from 'react'

export default function Modal(props) {
const {open, children, title, handleClose, handleClick }=props
  return (
   <dialog className='w-[300px] mt-[400px] m-auto bordeer p-3 ' open={open}>
            <h1>{title}</h1>
        {children}
              <footer>
                <Button onClick={handleClose}>Close</Button>
                <Button onClick={handleClick}>Save</Button>
              </footer>
              
              </dialog>
  )
}
