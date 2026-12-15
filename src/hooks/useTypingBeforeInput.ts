import { useEffect, useEffectEvent, type RefObject } from "react";
import { keysFromTextInput } from "../engine/textInput";

/** Read the native edit type, including deletion from an empty capture field. */
export function useTypingBeforeInput(
  ref: RefObject<HTMLTextAreaElement | null>,
  applyKeys: (keys: string[]) => void,
  enabled = true
) {
  const handleEdit = useEffectEvent((event: InputEvent) => {
    if (event.isComposing || !event.cancelable) return;
    const keys = keysFromTextInput(event.inputType, event.data);
    if (!keys.length) return;
    event.preventDefault();
    applyKeys(keys);
  });

  useEffect(() => {
    const input = ref.current;
    if (!enabled || !input) return;
    const onBeforeInput = (event: InputEvent) => handleEdit(event);
    input.addEventListener("beforeinput", onBeforeInput);
    return () => input.removeEventListener("beforeinput", onBeforeInput);
  }, [enabled, ref]);
}
