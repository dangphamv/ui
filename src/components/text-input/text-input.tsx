import { type VariantProps, cva } from "class-variance-authority";
import * as React from "react";
import { cn } from "../../lib/cn";

const controlVariants = cva(
  [
    "flex w-full items-center gap-2 rounded-md border border-input bg-background text-foreground shadow-xs",
    "transition-[border-color,box-shadow]",
    "focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50",
    "data-invalid:border-destructive data-invalid:focus-within:ring-destructive/30",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      size: {
        sm: "h-8 px-2.5 text-xs",
        md: "h-10 px-3 text-sm",
        lg: "h-12 px-4 text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export interface TextInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "prefix">,
    VariantProps<typeof controlVariants> {
  label?: React.ReactNode;
  /** Helper text under the field. Linked to the input via aria-describedby. */
  description?: React.ReactNode;
  /** Error message. Marks the field invalid and is announced with the input. */
  error?: React.ReactNode;
  /** Mark the field invalid without showing a message (e.g. the message lives elsewhere). */
  invalid?: boolean;
  /** Content before the value: an icon, "https://", "¥"… */
  startAddon?: React.ReactNode;
  /** Content after the value: a unit, a clear button, a password toggle… */
  endAddon?: React.ReactNode;
  /** Class for the outer wrapper (label + control + messages). `className` goes to the control box. */
  containerClassName?: string;
}

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      id,
      label,
      description,
      error,
      invalid,
      startAddon,
      endAddon,
      size,
      type = "text",
      required,
      disabled,
      className,
      containerClassName,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const descriptionId = description ? `${inputId}-description` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const isInvalid = invalid || Boolean(error);
    const describedBy =
      [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") || undefined;

    return (
      <div data-slot="text-input" className={cn("grid gap-1.5", containerClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              "text-sm font-medium leading-none text-foreground",
              disabled && "cursor-not-allowed opacity-50",
            )}
          >
            {label}
            {required && (
              <span aria-hidden="true" className="ms-0.5 text-destructive">
                *
              </span>
            )}
          </label>
        )}

        <div
          data-slot="text-input-control"
          data-invalid={isInvalid || undefined}
          data-disabled={disabled || undefined}
          className={cn(controlVariants({ size }), className)}
        >
          {startAddon && (
            <span data-slot="text-input-start" className="flex items-center text-muted-foreground">
              {startAddon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            type={type}
            required={required}
            disabled={disabled}
            aria-invalid={isInvalid || undefined}
            aria-describedby={describedBy}
            className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
            {...props}
          />
          {endAddon && (
            <span data-slot="text-input-end" className="flex items-center text-muted-foreground">
              {endAddon}
            </span>
          )}
        </div>

        {description && (
          <p id={descriptionId} className="text-xs text-muted-foreground">
            {description}
          </p>
        )}
        {error && (
          <p id={errorId} className="text-xs font-medium text-destructive">
            {error}
          </p>
        )}
      </div>
    );
  },
);
TextInput.displayName = "TextInput";
