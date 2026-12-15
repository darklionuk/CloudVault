import { useRef, useCallback } from "react";

export function useNativePicker() {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const pickFiles = useCallback((accept?: string, multiple = true, onSelect?: (files: FileList | null) => void) => {
    if (!inputRef.current) {
      const input = document.createElement("input");
      input.type = "file";
      input.multiple = multiple;
      if (accept) input.accept = accept;
      input.style.display = "none";
      document.body.appendChild(input);
      inputRef.current = input;
    }
    const el = inputRef.current;
    el.accept = accept ?? "*/*";
    el.multiple = multiple;
    el.onchange = () => onSelect?.(el.files);
    el.click();
  }, []);

  const saveDialog = useCallback((filename: string, blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  }, []);

  return { pickFiles, saveDialog, inputRef };
}
