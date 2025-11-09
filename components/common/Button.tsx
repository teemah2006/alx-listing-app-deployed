'use client';
import React from 'react';
import { ButtonProps } from '../../interfaces/index';

export const Button: React.FC<ButtonProps> = ({text, color, action}) => {
  return (
    <button onClick={action} className={`px-4 py-2 ${color} rounded-full flex items-center transition justify-center cursor-pointer`}> 
        {text || 'Click Me'}
    </button>
  );
}