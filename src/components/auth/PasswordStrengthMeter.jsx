import React from 'react';

const PasswordStrengthMeter = ({ password }) => {
  const calculateStrength = () => {
    let score = 0;
    if (!password) return score;

    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/\d/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    // Check for common weak passwords
    const weakPasswords = ['123456', 'abcdef', 'password', 'qwerty'];
    if (weakPasswords.some(weak => password.toLowerCase().includes(weak))) {
      return 1; // Cap the score if it contains a very weak string
    }

    return score;
  };

  const strength = calculateStrength();
  
  const getFeedback = () => {
    if (strength === 0) return 'Enter a password';
    if (strength <= 2) return 'Weak';
    if (strength <= 4) return 'Good';
    return 'Strong';
  };

  const getColor = () => {
    if (strength <= 2) return 'bg-red-500';
    if (strength <= 4) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="mt-2">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-slate-500 dark:text-slate-400">Password strength</span>
        <span className={`text-xs font-semibold ${
          strength <= 2 ? 'text-red-500' : strength <= 4 ? 'text-yellow-500' : 'text-green-500'
        }`}>
          {getFeedback()}
        </span>
      </div>
      <div className="flex gap-1 h-1.5">
        {[1, 2, 3, 4, 5].map((index) => (
          <div 
            key={index} 
            className={`flex-1 rounded-full transition-all duration-300 ${
              index <= strength ? getColor() : 'bg-slate-200 dark:bg-slate-700'
            }`} 
          />
        ))}
      </div>
      <div className="mt-2 text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
        Must contain: 8+ chars, 1 uppercase, 1 lowercase, 1 number, 1 special character.
      </div>
    </div>
  );
};

export default PasswordStrengthMeter;
