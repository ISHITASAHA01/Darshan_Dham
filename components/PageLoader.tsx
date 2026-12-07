"use client";

import { useEffect, useState } from "react";
import LoadingScreen from "./LoadingScreen";

export default function PageLoader() {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setVisible(false), 3500);
        return () => clearTimeout(timer);
    }, []);

    return visible ? <LoadingScreen /> : null;
}
