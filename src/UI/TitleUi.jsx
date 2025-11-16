import React from 'react'
import { FiUser, FiBookOpen, FiAward } from 'react-icons/fi'

export default function TitleUi({ 
  image , 
  name ,
  title ,
  followers ,
  courses ,
  rating ,
  onClick = () => {}
}) {
  return (
    <div className="w-full max-w-xs bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer hover:scale-105" onClick={onClick}>
      <div className="relative w-full h-64 overflow-hidden bg-gray-200">
        <img
          src={image?image:'s'}
          alt={name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            e.target.src = './TitleUi.png'
          }}
        />
      </div>

      <div className="px-6 py-5">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{name}</h3>
        <p className="text-sm text-gray-500 mb-4">{title}</p>

        <div className="flex items-center justify-between gap-3">
          <div className="flex-1 text-center py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center justify-center gap-1 mb-1">
              <FiUser size={16} className="text-blue-500" />
              <span className="text-xs text-gray-500">Followers</span>
            </div>
            <p className="font-semibold text-gray-800">{followers}</p>
          </div>

          <div className="flex-1 text-center py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center justify-center gap-1 mb-1">
              <FiBookOpen size={16} className="text-green-500" />
              <span className="text-xs text-gray-500">Courses</span>
            </div>
            <p className="font-semibold text-gray-800">{courses}</p>
          </div>

          <div className="flex-1 text-center py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center justify-center gap-1 mb-1">
              <FiAward size={16} className="text-yellow-500" />
              <span className="text-xs text-gray-500">Rating</span>
            </div>
            <p className="font-semibold text-gray-800">{rating}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
