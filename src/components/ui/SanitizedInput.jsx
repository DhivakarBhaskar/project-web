import React from 'react';
import Input from './Input';

/**
 * SanitizedInput component
 * Hardens client-side input validation against XSS injections & length exploits.
 */
export default function SanitizedInput({
  onChange,
  onBlur,
  sanitizeType = 'text',
  maxLength = 100,
  ...props
}) {
  const handleChange = (e) => {
    let val = e.target.value;

    if (sanitizeType === 'numeric') {
      val = val.replace(/\D/g, ''); // strip non-digits
    } else if (sanitizeType === 'phone') {
      val = val.replace(/[^\d+ -]/g, ''); // strip invalid phone chars
    } else if (sanitizeType === 'text') {
      // Basic XSS sanitization replacing unsafe HTML characters
      val = val.replace(/[<>]/g, '');
    }

    if (val.length > maxLength) {
      val = val.substring(0, maxLength);
    }

    e.target.value = val;
    if (onChange) onChange(e);
  };

  return <Input onChange={handleChange} {...props} />;
}
