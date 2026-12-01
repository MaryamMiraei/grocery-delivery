import type { ReactNode } from "react";

interface IFormProps {
  children: ReactNode;
  title?:string;
  className?: string;
}

const FormArea = ({ children, className, title }: IFormProps) => {
  return (
    <section className={`rounded-2xl bg-white p-5 shadow-md border border-gray-300 ${className}`}>
      <h1>{title}</h1>
      {children}
    </section>
  );
};

export default FormArea;
