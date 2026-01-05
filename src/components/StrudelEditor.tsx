import { useEffect, useRef, useState } from "react";
import { transformHexCode } from "../algo";

declare module "react/jsx-runtime" {
  namespace JSX {
    interface IntrinsicElements {
      "strudel-editor": any;
    }
  }
}

interface StrudelEditorProps {
  code: string;
  className?: string;
  onCodeUpdated?: () => void;
  needsUpdate: boolean;
  room?: number;
  onClear?: () => void;
}

export const StrudelEditor = ({
  className,
  code,
  onCodeUpdated,
  needsUpdate,
  room = 1,
  onClear,
}: StrudelEditorProps) => {
  const strudelRef = useRef<any>(null);

  const [capturedNotes, setCapturedNotes] = useState<string[][]>([]);

  const saveNotes = () => {
    const notes = [...capturedNotes, [transformHexCode(code), code]];
    setCapturedNotes(notes);
    return notes;
  };

  const updateStrudelEditor = (notes?: string[][]) => {
    const value = notes || capturedNotes;
    if (
      !value ||
      (Array.isArray(value) &&
        value.flatMap((v) => v).filter(Boolean).length === 0)
    ) {
      strudelRef.current?.setAttribute("code", "");
    } else {
      strudelRef.current?.setAttribute(
        "code",
        `chord(\`${value
          .map((v) => v[0])
          .filter(Boolean)
          .join(" ")}\`).voicing().room(${room})`
      );
    }

    onCodeUpdated?.();
  };

  const toggleStart = (toggle: boolean) => {
    if (toggle) {
      strudelRef.current?.editor?.repl?.evaluate(
        strudelRef.current?.getAttribute("code")
      );
    } else {
      strudelRef.current?.editor?.repl?.stop();
    }
  };

  const handleClear = () => {
    setCapturedNotes([]);
    toggleStart(false);
    onClear?.();
  };

  useEffect(() => {
    const interval = setInterval(() => {
      console.log(capturedNotes);
    }, 1000);

    return () => clearInterval(interval);
  }, [capturedNotes]);

  useEffect(() => {
    if (needsUpdate) {
      updateStrudelEditor(saveNotes());
    }
  }, [needsUpdate]);

  return (
    <div>
      <p>press ctrl+enter to play | press ctrl+. to stop</p>
      <strudel-editor
        className={`${className}`}
        ref={strudelRef}
      ></strudel-editor>
      <div className="flex flex-row-reverse gap-2 mt-2">
        <button
          className="p-2 bg-stone-500 text-white rounded hover:bg-stone-600"
          onClick={() => toggleStart(false)}
        >
          Stop
        </button>
        <button
          className="p-2 bg-stone-500 text-white rounded hover:bg-stone-600"
          onClick={() => toggleStart(true)}
        >
          Start
        </button>
        <button
          className="p-2 bg-stone-500 text-white rounded hover:bg-stone-600"
          onClick={handleClear}
        >
          Clear
        </button>
      </div>
    </div>
  );
};
