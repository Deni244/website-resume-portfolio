import { Kurale, Montserrat, Rubik_Dirt, Inter } from "next/font/google";

export const kurale = Kurale({ subsets: ["latin"], weight: "400", variable: '--font-kurale', preload: false });
export const montserrat = Montserrat({subsets: ['latin'],weight: ['400', '700'], variable: '--font-montserrat', preload: false});
export const inter = Inter({subsets: ['latin'],weight: ['400', '700'], variable: '--font-inter', preload: false});
export const rubikDirt = Rubik_Dirt({ subsets: ["latin"], weight: "400", variable: '--font-rubik', preload: false });