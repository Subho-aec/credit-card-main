export interface FormData {
  cc_num: string;
  amt: string;
  zip: string;
  userCity: string;
  lat: string;
  long: string;
  city_pop: string;
  unix_time: string;
  merchantCity: string;
  merch_lat: string;
  merch_long: string;
}

export interface FormErrors {
  cc_num?: string;
  amt?: string;
  zip?: string;
  userCity?: string;
  merchantCity?: string;
}