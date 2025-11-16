import React from 'react'

export const Button = ({ text, icon, onClick = () => {}, disabled = false, variant = 'primary', size = 'md', className = '' }) => {
  const baseStyles = 'flex items-center gap-2 font-semibold rounded-lg transition-all duration-300 cursor-pointer'
  
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-7 py-3 text-lg'
  }

  const variantStyles = {
    primary: 'bg-blue-500 text-white hover:bg-blue-700 hover:shadow-lg hover:-translate-y-1 active:bg-blue-900 active:shadow-md active:translate-y-0 disabled:bg-gray-400 disabled:cursor-not-allowed',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 hover:shadow-md active:bg-gray-400 disabled:bg-gray-300 disabled:cursor-not-allowed',
    outline: 'border-2 border-blue-500 text-blue-500 hover:bg-blue-50 active:bg-blue-100 disabled:border-gray-400 disabled:text-gray-400 disabled:cursor-not-allowed'
  }

  return (
    <button 
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      {text && <span>{text}</span>}
    </button>
  );
};

export default Button;
