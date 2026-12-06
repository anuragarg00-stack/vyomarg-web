/*
 * Field checks shared by the forms and the server. Each check returns the
 * message to show, or nothing when the value is fine.
 */

type Check = (value: string) => string | undefined;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
<<<<<<< HEAD
/** Common slips: stray symbols, and dots at either end, beside the @ or in a row. */
=======
/** Slips the API's email check rejects: stray symbols, and dots at either end, beside the @ or in a row. */
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
const EMAIL_SLIP = /[,;:<>()[\]\\"]|\.\.|^\.|\.@|@\.|\.$/;

export const checkName: Check = (v) => {
  const value = v.trim();
  if (!value) return "Enter your name.";
  if (value.length < 2) return "Enter at least 2 characters.";
  if (value.length > 255) return "Keep your name under 255 characters.";
};

export const checkEmail: Check = (v) => {
  const value = v.trim();
  if (!value) return "Enter your email address.";
  if (value.length > 254 || !EMAIL.test(value)) return "Enter a full email address, like name@company.com.";
  if (EMAIL_SLIP.test(value)) return "Check for a small mistake, such as an extra dot or comma.";
<<<<<<< HEAD
=======
};

/** Optional. */
export const checkPhone: Check = (v) => {
  const value = v.trim();
  if (value && !/^[\d+\-\s()]{6,40}$/.test(value)) return "Use 6 to 40 digits. Spaces, +, - and brackets are fine.";
>>>>>>> fa7e0a3d602883a7bfe9c7240993bdd25d028830
};

/** Optional. */
export const checkCompany: Check = (v) => {
  if (v.trim().length > 255) return "Keep the company name under 255 characters.";
};

export const MESSAGE_LIMIT = 2000;

export const checkMessage: Check = (v) => {
  const value = v.trim();
  if (value.length < 10) return "Tell us a little more, in at least 10 characters.";
  if (value.length > MESSAGE_LIMIT) return `Keep your message under ${MESSAGE_LIMIT.toLocaleString("en-GB")} characters.`;
};

/** Optional. A web address, with or without https://. */
export const checkSite: Check = (v) => {
  const value = v.trim();
  if (!value) return;
  if (value.length > 255) return "Keep the address under 255 characters.";
  if (!/^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(value)) return "Enter a web address, like yourcompany.com.";
};
