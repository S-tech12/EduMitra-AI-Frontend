import * as React from "react";
import { clsx } from "clsx";

interface OTPInputProps {
  length?: number;
  onChange: (otp: string) => void;
  error?: boolean;
}

const OTPInput = ({ length = 6, onChange, error }: OTPInputProps) => {
  const [otp, setOtp] = React.useState<string[]>(new Array(length).fill(""));
  const inputRefs = React.useRef<HTMLInputElement[]>([]);

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return;

    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);
    onChange(newOtp.join(""));

    // Move to next input if current field is filled
    if (element.value !== "" && index < length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    // Move to previous input on backspace if current field is empty
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, length).split("");
    if (pastedData.every((char) => !isNaN(Number(char)))) {
      const newOtp = [...otp];
      pastedData.forEach((char, index) => {
        newOtp[index] = char;
        if (inputRefs.current[index]) {
          inputRefs.current[index].value = char;
        }
      });
      setOtp(newOtp);
      onChange(newOtp.join(""));
      // Focus last filled or next empty
      const focusIndex = Math.min(pastedData.length, length - 1);
      inputRefs.current[focusIndex].focus();
    }
  };

  return (
    <div className="flex gap-2 justify-center" onPaste={handlePaste}>
      {otp.map((data, index) => (
        <input
          key={index}
          type="text"
          maxLength={1}
          className={clsx(
            "w-12 h-12 border rounded-xl text-center text-lg font-bold bg-zinc-900/50 text-white focus:outline-none transition-all duration-300 backdrop-blur-sm",
            error
              ? "border-red-500/50 ring-2 ring-red-500/20"
              : "border-zinc-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20"
          )}
          value={data}
          onChange={(e) => handleChange(e.target, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          ref={(el) => {
            if (el) inputRefs.current[index] = el;
          }}
        />
      ))}
    </div>
  );
};

export { OTPInput };
