import React from 'react';
import { Profile, ProfileType } from '../types';
import ProfileIcon from './ProfileIcon';
import PeekingCharacter from './PeekingCharacter';

interface ProfileSelectionProps {
  profiles: Profile[];
  onAddAdult: () => void;
  onAddChild: () => void;
}

const PlusIcon: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
);

const ProfileSelection: React.FC<ProfileSelectionProps> = ({ profiles, onAddAdult, onAddChild }) => {
  const adultProfiles = profiles.filter(p => p.type === ProfileType.ADULT);
  const childProfiles = profiles.filter(p => p.type === ProfileType.CHILD);

  return (
    <div className="w-full max-w-4xl text-center animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-bold mb-12 text-gray-900">Who's watching?</h1>
      
      <div className="mb-12">
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
          {adultProfiles.map(profile => (
            <ProfileIcon key={profile.id} name={profile.name} />
          ))}
          <div 
            onClick={onAddAdult}
            className="flex flex-col items-center gap-2 group cursor-pointer"
          >
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300 transform group-hover:scale-105">
                <PlusIcon />
            </div>
            <span className="text-lg text-gray-600 group-hover:text-indigo-600 transition-colors duration-300">Add profile</span>
          </div>
        </div>
      </div>

      <div className="mb-12">
          {childProfiles.length > 0 && (
            <div className="relative inline-block mb-6">
                <h2 className="text-2xl font-semibold pb-2">Child profiles</h2>
                <svg
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 w-full"
                    viewBox="0 0 150 6"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M1.125 4.125C29.625 1.625 91.125 -1.375 148.125 4.125"
                        stroke="#63D5FA"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                </svg>
            </div>
          )}
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 mt-4">
              {childProfiles.map(profile => (
                  <ProfileIcon key={profile.id} name={profile.name} isChild={true} />
              ))}
              <div 
                onClick={onAddChild}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div className="relative w-28 h-28 md:w-36 md:h-36 transition-transform duration-300 transform group-hover:scale-105">
                    <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center text-gray-500 group-hover:bg-[#63D5FA] group-hover:text-white transition-colors duration-300">
                        <PlusIcon />
                    </div>
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-20 md:w-24 pointer-events-none">
                        <PeekingCharacter className="text-[#EB468A] group-hover:text-white transition-colors duration-300" />
                    </div>
                </div>
                <span className="text-lg text-gray-600 group-hover:text-[#EB468A] transition-colors duration-300">Add child</span>
              </div>
          </div>
      </div>

    </div>
  );
};

export default ProfileSelection;