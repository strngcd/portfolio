// Contact form options and validation, kept apart from the component.
export const budgetOptions = ['< $500', '$500–$2,000', '$2,000–$5,000', '$5,000+', 'Not sure yet'];
export const timelineOptions = ['As soon as possible', 'Within a month', '1–3 months', 'More than 3 months', 'Flexible'];

export const requiredFields = {
  name: 'Please enter your name.',
  email: 'Please enter your email address.',
  message: 'Please describe what you need built.',
};

export function validateEnquiry(values) {
  const errors = {};
  Object.entries(requiredFields).forEach(([field, message]) => {
    if (!String(values[field] ?? '').trim()) errors[field] = message;
  });
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(values.email).trim())) {
    errors.email = 'Please enter a valid email address, like name@example.com.';
  }
  return errors;
}
