import type { SVGProps } from "react";

export function Icons({ ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

Icons.logo = ({ ...props }: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
        <circle cx="12" cy="12" r="10" />
        <path d="M16.2 7.8c-2.3 2.3-3 6.4-1.4 8.4" />
        <path d="M12 12c-2.3 2.3-3 6.4-1.4 8.4" />
        <path d="M7.8 16.2c2.3-2.3 6.4-3 8.4-1.4" />
        <path d="M12 12c2.3-2.3 6.4-3 8.4-1.4" />
    </svg>
);
