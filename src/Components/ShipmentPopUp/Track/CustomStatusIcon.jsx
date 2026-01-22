import React from 'react'
import './CustomStatusIcon.css'
import cargo from '../../../../assets/Cargo.svg'
import { AiOutlineCheck } from "react-icons/ai";

const CustomStatusIcon = ({complete,active}) => {
  return (
    <>
        {
          complete && <div className='tick'>
                      <AiOutlineCheck size={16}/>
                  </div>
        }
        {
           active && 
                      <>
                          <div className="ship_icon">
                          
                          </div>
                          <div className='cargo'>
                              <img src={cargo} alt="" />
                          </div>
                      </>
        }
    </>
  )
}

export default CustomStatusIcon