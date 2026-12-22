import type { PinCodeApiResponse } from '@/features/navigation/types/location.types';

export const locationsMock: Record<string, PinCodeApiResponse[]> = {
  '600031': [
    {
      Message: 'Number of pincode(s) found: 1',
      Status: 'Success',
      PostOffice: [
        {
          Name: 'Chetput Post Office',
          District: 'Chennai',
          State: 'Tamil Nadu',
          Country: 'India',
          Pincode: '600031',
        },
      ],
    },
  ],

  '600077': [
    {
      Message: 'Number of pincode(s) found: 1',
      Status: 'Success',
      PostOffice: [
        {
          Name: 'Thiruverkadu Post Office',
          District: 'Tiruvallur',
          State: 'Tamil Nadu',
          Country: 'India',
          Pincode: '600077',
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

  '560001': [
    {
      Message: 'Number of pincode(s) found: 1',
      Status: 'Success',
      PostOffice: [
        {
          Name: 'Bengaluru GPO',
          District: 'Bengaluru',
          State: 'Karnataka',
          Country: 'India',
          Pincode: '560001',
        },
      ],
    },
  ],

  '110001': [
    {
      Message: 'Number of pincode(s) found: 1',
      Status: 'Success',
      PostOffice: [
        {
          Name: 'New Delhi GPO',
          District: 'New Delhi',
          State: 'Delhi',
          Country: 'India',
          Pincode: '110001',
        },
      ],
    },
  ],

  '700001': [
    {
      Message: 'Number of pincode(s) found: 1',
      Status: 'Success',
      PostOffice: [
        {
          Name: 'Kolkata GPO',
          District: 'Kolkata',
          State: 'West Bengal',
          Country: 'India',
          Pincode: '700001',
        },
      ],
    },
  ],

  '500001': [
    {
      Message: 'Number of pincode(s) found: 1',
      Status: 'Success',
      PostOffice: [
        {
          Name: 'Hyderabad GPO',
          District: 'Hyderabad',
          State: 'Telangana',
          Country: 'India',
          Pincode: '500001',
        },
      ],
    },
  ],
};
