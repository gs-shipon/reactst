import React from 'react'

const Button = (props) => {
  return (
  <button className={`bg-blue-700 px-4 py-2.5 rounded-2xl text-white `}>{props.btntxt}</button>
  )
}

export default Button