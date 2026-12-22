import type { PinCodeApiResponse } from '@/features/navigation/types/location.types';

export const locationsMock: Record<string, PinCodeApiResponse[]> = {
  '600031': [
    {
      Message: 'Number of pincode(s) found: 1',
      Status: 'Success',
      PostOffice: [
        {
          Name: 'Example Post Office',
          District: 'Chennai',
          State: 'Tamil Nadu',
          Country: 'India',
          Pincode: '600031',
        },
      ],
    },
  ],

  '400001': [
    {
      Message: 'Number of pincode(s) found: 1',
      Status: 'Success',
      PostOffice: [
        {
          Name: 'Mumbai GPO',
          District: 'Mumbai',
          State: 'Maharashtra',
          Country: 'India',
          Pincode: '400001',
        },
      ],
    },
  ],
};