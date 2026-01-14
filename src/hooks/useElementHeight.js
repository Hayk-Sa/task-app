import { useEffect, useRef, useState } from "react";

export function useElementHeight(cssVarName) {
    const ref = useRef(null);
    const [height, setHeight] = useState(0);

    useEffect(() => {
        if (!ref.current) return;

        const el = ref.current;

        const update = () => {
            const h = el.getBoundingClientRect().height;
            setHeight(h);

            if (cssVarName) {
                document.documentElement.style.setProperty(
                    cssVarName,
                    `${h}px`
                );
            }
        };

        update();

        const ro = new ResizeObserver(update);
        ro.observe(el);

        return () => ro.disconnect();
    }, [cssVarName]);

    return { ref, height };
}
