import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
    plugins: [react()],
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    scene: ["three", "@react-three/fiber"],
                    motion: ["framer-motion"],
                },
            },
        },
    },
});
