export const SITE = {
  owner: 'Miroslav Sklyar',
  github: 'https://github.com/Pyrobyte06L',
  linkedin: 'https://www.linkedin.com/in/miroslav-sklyar-5ba546385/',
  /** Public URL of the deployed site */
  url: 'https://24b031107.freedev.app',
};

/**
 * The e-mail address is stored as reversed character codes and assembled only after the visitor
 * presses "Show e-mail", so it never appears as plain text in the HTML (FR-10, AC-12).
 */
const EMAIL_CODES = [109, 111, 99, 46, 108, 105, 97, 109, 103, 64, 54, 48, 114, 97, 121, 108, 107, 115, 109];

export function revealEmail(): string {
  return String.fromCharCode(...EMAIL_CODES).split('').reverse().join('');
}
