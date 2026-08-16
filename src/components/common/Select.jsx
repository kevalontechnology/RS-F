import React, { forwardRef } from 'react';

const Select = forwardRef(({
  label,
  options = [],
  error,
  placeholder = 'Select option...',
  required = false,
  className = "",
  disabled = false,
  id,
  ...props
}, ref) => {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="flex flex-col gap-1 w-full text-left">
      {label && (
        <label htmlFor={selectId} className="text-xs font-semibold text-slate-700">
          {label} {required && <span className="text-rose-600">*</span>}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        disabled={disabled}
        className={`erp-input cursor-pointer ${error ? 'border-rose-500 focus:ring-rose-500 focus:border-rose-500' : ''} ${className}`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt, idx) => {
          const value = typeof opt === 'object' ? opt.value : opt;
          const labelText = typeof opt === 'object' ? opt.label : opt;
          return (
            <option key={idx} value={value}>
              {labelText}
            </option>
          );
        })}
      </select>
      {error && <span className="text-2xs text-rose-600 font-medium">{error.message || error}</span>}
    </div>
  );
});

Select.displayName = 'Select';
export default Select;
