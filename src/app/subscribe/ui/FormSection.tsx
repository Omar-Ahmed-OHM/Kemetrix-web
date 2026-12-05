import type { FormSectionProps } from "@/shared/interfaces";

export function FormSection({ title, children }: FormSectionProps) {
  return (
    <fieldset className="m-0 flex flex-col gap-5 rounded-big border-0 bg-surface p-6 shadow-ring sm:p-8">
      <legend className="float-start mb-1 w-full p-0 text-xl font-semibold">{title}</legend>
      {children}
    </fieldset>
  );
}
