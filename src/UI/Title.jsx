import React from 'react'
import { FiUser, FiEye, FiStar } from 'react-icons/fi'

export default function Title({image, followers , views , rating , avatar , title , price , description}) {
  return (
    <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative w-  h-56 overflow-hidden bg-gray-200">
        <img 
          src={image?image:'./people.png'} 
          alt={title}
          className="w-full  h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <FiUser size={18} />
            <span>{followers}</span>
          </div>
          <div className="flex items-center gap-1">
            <FiEye size={18} />
            <span>{views}</span>
          </div>
          <div className="flex items-center gap-1">
            <FiStar size={18} className="text-yellow-500" />
            <span>{rating}</span>
          </div>
        </div>
        <img 
          src={avatar?avatar:'./a.png'} 
          alt="avatar"
          className="w-10 h-10 rounded-full border-2 border-blue-500"
        />
      </div>

      <div className="px-6 py-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-2xl font-bold text-gray-800">{title?title:'Development'}</h3>
          <span className="text-2xl font-bold text-blue-500">{price?price:'$150'}</span>
        </div>
        <p className="text-gray-600 text-sm leading-6">
          {description?description:'Lorem ipsum dolor sit amet, consecte adipiscing elit. Placerat mauris non dictumst in leo. Lorem ipsum dolor sit.'}
        </p>
      </div>
    </div>
  )
}
