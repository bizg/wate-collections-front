import React from "react";

export default function Button({
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`btn btn-brand ${className}`} {...props}>
      {children}
    </button>
  );
}
