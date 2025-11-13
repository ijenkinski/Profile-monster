import React, { useState, useEffect } from 'react';
import { ProfileType } from '../types';
import Expandable from './Expandable';

interface ProfileFormProps {
  profileType: ProfileType;
  onSubmit: (profileData: { name: string; dob: string }) => void;
  onCancel: () => void;
}

const ProfileForm: React.FC<ProfileFormProps> = ({ profileType, onSubmit, onCancel }) => {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [error, setError] = useState('');

  const title = profileType === ProfileType.ADULT ? 'Add new profile' : 'Add child profile';

  const currentYear = new Date().getFullYear();
  // For ages 0-12. A child could be born 13 years ago but still be 12.
  const years = Array.from({ length: 14 }, (_, i) => currentYear - i); 
  const months = [
    { value: '01', name: 'January' }, { value: '02', name: 'February' },
    { value: '03', name: 'March' }, { value: '04', name: 'April' },
    { value: '05', name: 'May' }, { value: '06', name: 'June' },
    { value: '07', name: 'July' }, { value: '08', name: 'August' },
    { value: '09', name: 'September' }, { value: '10', name: 'October' },
    { value: '11', name: 'November' }, { value: '12', name: 'December' },
  ];
  
  const validateChildAge = (selectedYear: string, selectedMonth: string): boolean => {
    if (!selectedYear || !selectedMonth) return true; // Not enough info to validate, assume ok for now
    
    // Use the last day of the month for an accurate age check
    const lastDayOfMonth = new Date(parseInt(selectedYear), parseInt(selectedMonth), 0).getDate();
    const birthDate = new Date(parseInt(selectedYear), parseInt(selectedMonth) - 1, lastDayOfMonth);

    const today = new Date();
    // The exact date 13 years ago
    const thirteenYearsAgo = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());

    // If the birth date is after "13 years ago today", they are still 12.
    // e.g. Today is Nov 15 2025. 13 years ago was Nov 15 2012.
    // If birthdate is Nov 30 2012, they are still 12 because Nov 30 2012 > Nov 15 2012.
    // If birthdate is Nov 14 2012, they are 13 because Nov 14 2012 is not > Nov 15 2012.
    return birthDate > thirteenYearsAgo;
  };

  useEffect(() => {
    if (profileType === ProfileType.CHILD && month && year) {
      if (!validateChildAge(year, month)) {
        setError("Sorry, it looks like they're over 13. This means they can create their own account");
      } else {
        setError('');
      }
    }
  }, [month, year, profileType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (profileType === ProfileType.ADULT) {
        if (!name.trim() || !dob) {
            setError('Please fill out all fields.');
            return;
        }
        setError('');
        onSubmit({ name, dob });
        return;
    }

    // Child profile logic
    if (!name.trim() || !month || !year) {
      setError('Please fill out all fields.');
      return;
    }

    if (!validateChildAge(year, month)) {
      setError("Sorry, it looks like they're over 13. This means they can create their own account");
      return;
    }
    
    setError('');
    const lastDay = new Date(parseInt(year), parseInt(month), 0).getDate();
    const dayString = String(lastDay).padStart(2, '0');
    
    onSubmit({ name, dob: `${year}-${month}-${dayString}` });
  };

  return (
    <div className="w-full max-w-lg p-8 bg-white rounded-lg shadow-2xl animate-fade-in-up">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-900">{title}</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="displayName" className="block text-sm font-medium text-gray-600 mb-2">
            Display name
          </label>
          <input
            type="text"
            id="displayName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            placeholder="e.g., Jane Doe"
          />
        </div>

        {profileType === ProfileType.ADULT ? (
            <div>
                <label htmlFor="dob" className="block text-sm font-medium text-gray-600 mb-2">
                    Date of birth
                </label>
                <input
                    type="date"
                    id="dob"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none"
                />
            </div>
        ) : (
            <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                    Month and year of birth
                </label>
                <div className="flex gap-4">
                    <select
                        id="month"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        className="flex-1 pl-4 pr-10 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none bg-no-repeat bg-[size:20px] bg-[position:right_12px_center] bg-[url('data:image/svg+xml,%3csvg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 20 20%22%3e%3cpath stroke=%22%236b7280%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 stroke-width=%221.5%22 d=%22M6 8l4 4 4-4%22/%3e%3c/svg%3e')]"
                        aria-label="Month of birth"
                    >
                        <option value="" disabled>Month</option>
                        {months.map(m => <option key={m.value} value={m.value}>{m.name}</option>)}
                    </select>
                    <select
                        id="year"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="flex-1 pl-4 pr-10 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none bg-no-repeat bg-[size:20px] bg-[position:right_12px_center] bg-[url('data:image/svg+xml,%3csvg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 20 20%22%3e%3cpath stroke=%22%236b7280%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 stroke-width=%221.5%22 d=%22M6 8l4 4 4-4%22/%3e%3c/svg%3e')]"
                        aria-label="Year of birth"
                    >
                        <option value="" disabled>Year</option>
                        {years.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                </div>
            </div>
        )}

        <div className="pt-0">
            <Expandable title="What's this for?">
                <p className="text-sm text-gray-500">
                Providing a date of birth helps us customize the experience and ensure age-appropriate content is shown, especially for child profiles. This information is kept private and secure.
                </p>
            </Expandable>
        </div>
        
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <div className="pt-4 flex flex-col gap-4">
            <button
                type="submit"
                className="w-full flex-1 px-6 py-3 bg-[#0071F1] text-white font-semibold rounded-md hover:bg-opacity-90 transition-all duration-300"
            >
                Create profile
            </button>
            <button
                type="button"
                onClick={onCancel}
                className="w-full flex-1 px-6 py-3 bg-white text-[#141414] border border-[#141414] font-semibold rounded-md hover:bg-gray-100 transition-colors duration-300"
            >
                Cancel
            </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileForm;