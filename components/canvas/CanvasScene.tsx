"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useMemo, useRef, useState, useEffect } from "react";
import { PresenceField } from "./PresenceField";

export function CanvasScene() {
    return (
        <div className="fixed top-0 left-0 w-full h-screen -z-10 bg-background overflow-hidden">
            <Canvas
                camera={{ position: [0, 0, 1] }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
            >
                <Suspense fallback={null}>
                    <PresenceField />
                </Suspense>
            </Canvas>
        </div>
    );
}
