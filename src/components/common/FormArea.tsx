import type { ReactNode } from "react";

interface IFormProps {
  children: ReactNode;
  className?: string;
}

const FormArea = ({ children, className }: IFormProps) => {
  return (
    <section className={`rounded-2xl bg-white p-5 shadow-md border border-gray-300 ${className}`}>
      {children}
    </section>
  );
};

export default FormArea;
