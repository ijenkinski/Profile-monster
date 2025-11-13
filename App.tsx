import React, { useState } from 'react';
import { Profile, ProfileType } from './types';
import ProfileSelection from './components/ProfileSelection';
import ProfileForm from './components/ProfileForm';
import Header from './components/Header';

const initialProfiles: Profile[] = [
  { id: 1, name: 'Alice', dob: '1990-05-15', type: ProfileType.ADULT },
  { id: 2, name: 'Bob', dob: '1988-11-20', type: ProfileType.ADULT },
  { id: 3, name: 'Charlie', dob: '2015-08-01', type: ProfileType.CHILD },
];

enum Page {
  SELECTION,
  FORM,
}

const App: React.FC = () => {
  const [profiles, setProfiles] = useState<Profile[]>(initialProfiles);
  const [currentPage, setCurrentPage] = useState<Page>(Page.SELECTION);
  const [profileTypeToAdd, setProfileTypeToAdd] = useState<ProfileType>(ProfileType.ADULT);

  const handleShowForm = (type: ProfileType) => {
    setProfileTypeToAdd(type);
    setCurrentPage(Page.FORM);
  };

  const handleAddProfile = (newProfileData: Omit<Profile, 'id' | 'type'>) => {
    const newProfile: Profile = {
      id: Date.now(),
      ...newProfileData,
      type: profileTypeToAdd,
    };
    setProfiles([...profiles, newProfile]);
    setCurrentPage(Page.SELECTION);
  };

  const handleCancel = () => {
    setCurrentPage(Page.SELECTION);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
        <Header />
        <main className="flex-grow flex flex-col items-center justify-center w-full">
            {currentPage === Page.SELECTION && (
                <ProfileSelection 
                    profiles={profiles}
                    onAddAdult={() => handleShowForm(ProfileType.ADULT)}
                    onAddChild={() => handleShowForm(ProfileType.CHILD)}
                />
            )}
            {currentPage === Page.FORM && (
                <ProfileForm 
                    profileType={profileTypeToAdd}
                    onSubmit={handleAddProfile}
                    onCancel={handleCancel}
                />
            )}
        </main>
    </div>
  );
};

export default App;
