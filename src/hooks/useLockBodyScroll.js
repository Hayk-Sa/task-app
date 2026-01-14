import { useEffect } from "react";

export function useLockBodyScroll(active, onEscape) {
    useEffect(() => {
        if (!active) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                onEscape?.();
            }
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [active, onEscape]);
}
