
import { http, HttpResponse } from 'msw';
import { locationsMock } from './locations.mock';
import { authHandlers } from '@/features/auth/mocks/auth.handlers';
export const handlers = [
  //takes every handler inside auth
  ...authHandlers,
  // PIN code API
  http.get(
    'https://api.postalpincode.in/pincode/:pinCode',
    ({ params }) => {
      const pinCode = String(params.pinCode);
      const location = locationsMock[pinCode];

      if (!location) {
        return HttpResponse.json([
          {
            Message: 'No records found',
            Status: 'Error',
            PostOffice: null,
          },
        ]);
      }

      return HttpResponse.json(location);
    }
  ),

];
