"use client";
import React, { use, useRef, useEffect } from "react";

import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsap } from "@gsap/react";

gsap.registerPlugin(SplitText, ScrollTrigger);

export default function AnimationFade({ children }) {
    const containerRef = useRef(null);

    useEffect(() => {
        gsap.from(containerRef.current, {
            scrollTrigger: containerRef.current,
            opacity: 0,  // start invisible
            duration: 4,
        });
    }, []);


    return (
        <div ref={containerRef}>{children}</div>
    )
}
