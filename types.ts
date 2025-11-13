
export enum ProfileType {
  ADULT = 'ADULT',
  CHILD = 'CHILD',
}

export interface Profile {
  id: number;
  name: string;
  dob: string;
  type: ProfileType;
}
   