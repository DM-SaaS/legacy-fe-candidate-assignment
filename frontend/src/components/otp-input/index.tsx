import { useRef, type FC, type KeyboardEvent } from "react";
import { Box, TextField } from "@mui/material";

interface OTPInputProps {
  value: string;
  onChange: (val: string) => void;
}

export const OTPInput: FC<OTPInputProps> = ({ value, onChange }) => {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (digit: string, index: number) => {
    const newValue = value.split("");
    newValue[index] = digit.replace(/\D/, "");
    const joined = newValue.join("");
    onChange(joined);

    if (digit && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>, index: number) => {
    if (e.key === "Backspace" && !value[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      {Array.from({ length: 6 }, (_, i) => (
        <TextField
          key={i}
          inputRef={(el) => (inputsRef.current[i] = el)}
          value={value[i] || ""}
          onChange={(e) => handleChange(e.target.value, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          slotProps={{
            htmlInput: {
              maxLength: 1,
              style: { textAlign: "center", fontSize: "1.5rem" },
            },
          }}
        />
      ))}
    </Box>
  );
};
