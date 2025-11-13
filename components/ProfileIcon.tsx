import React from 'react';
import PeekingCharacter from './PeekingCharacter';

interface ProfileIconProps {
  name: string;
  isChild?: boolean;
}

const colors = [
    'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500', 'bg-pink-500', 'bg-indigo-500'
];

const ProfileIcon: React.FC<ProfileIconProps> = ({ name, isChild = false }) => {
  const initial = name.substring(0, 1).toUpperCase();

  let finalBgColor: string;
  let finalCharColor: string | undefined;

  if (isChild) {
    finalBgColor = 'bg-[#63D5FA]';
    finalCharColor = 'text-[#EB468A]';
  } else {
    const colorIndex = name.charCodeAt(0) % colors.length;
    finalBgColor = colors[colorIndex];
  }


  return (
    <div className="flex flex-col items-center gap-2 group cursor-pointer">
      <div className={`relative w-28 h-28 md:w-36 md:h-36 rounded-full flex items-center justify-center text-5xl font-bold text-white transition-all duration-300 transform group-hover:scale-105 ${finalBgColor}`}>
        {initial}
        {isChild && (
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-20 md:w-24 pointer-events-none">
                <PeekingCharacter className={finalCharColor} />
            </div>
        )}
      </div>
      <span className="text-lg text-gray-700 group-hover:text-gray-900 transition-colors duration-300">{name}</span>
    </div>
  );
};

export default ProfileIcon;
