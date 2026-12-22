import type {
  PostOffice,
  PinCodeApiResponse,
} from '../types/location.types';

export async function getLocationByPinCode(
  pinCode: string
): Promise<PostOffice[]> {
  // Step 1: Send request to India Post API
  const response = await fetch(
    `https://api.postalpincode.in/pincode/${pinCode}`
  );

  // Step 2: Check HTTP response
  if (!response.ok) {
    throw new Error('Unable to fetch location details. Please try again.');
  }

  // Step 3: Convert JSON response into typed data
  const data = (await response.json()) as PinCodeApiResponse[];

  // Step 4: Get the first response object
  const result = data[0];

  // Step 5: Validate the API result
  if (
    !result ||
    result.Status !== 'Success' ||
    !result.PostOffice?.length
  ) {
    throw new Error('No location found for this PIN code.');
  }

  // Step 6: Return post office details
  return result.PostOffice;
}
