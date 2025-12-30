import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", ...rest }, ref) => {
    return <input ref={ref} className={className} {...rest} />;
  }
);

Input.displayName = "Input";

export default Input;
