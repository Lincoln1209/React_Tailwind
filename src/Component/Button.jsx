import React from 'react'

const Button = ({children,className}) => {
  return (
    <div>
        <button className={`bg-red-500 hover:bg-white text-white hover:text-black font-bold py-2 px-4 rounded-3xl cursor-pointer ${className}`}>
            {children}
        </button>
    </div>
  )
}

export default Button