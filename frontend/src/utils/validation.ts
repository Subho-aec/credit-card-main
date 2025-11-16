export const validateForm = (formData: {
  cc_num: string;
  amt: string;
  zip: string;
  userCity: string;
  merchantCity: string;
}) => {
  const errors: Record<string, string> = {};

  // Card Number validation (16 digits)
  if (!/^\d{16}$/.test(formData.cc_num)) {
    errors.cc_num = 'Card number must be exactly 16 digits';
  }

  // Amount validation (positive number, max 2 decimal places)
  if (!/^\d+(\.\d{0,2})?$/.test(formData.amt) || parseFloat(formData.amt) <= 0) {
    errors.amt = 'Please enter a valid positive amount';
  }

  // ZIP Code validation (6 digits as requested)
  if (!/^\d{6}$/.test(formData.zip)) {
    errors.zip = 'ZIP code must be exactly 6 digits';
  }

  // City name validations (letters, spaces, and basic punctuation)
  const cityRegex = /^[a-zA-Z\s.,'-]+$/;
  
  if (!cityRegex.test(formData.userCity) || formData.userCity.length < 2) {
    errors.userCity = 'Please enter a valid city name';
  }

  if (!cityRegex.test(formData.merchantCity) || formData.merchantCity.length < 2) {
    errors.merchantCity = 'Please enter a valid city name';
  }

  return errors;
};