import { Animation } from "./Animation";
/**
 * Chalk Animation
 *
 * Console animations for your CLI tools
 *
 * ```typescript
 * const animation = ChalkAnimation.rainbow("hello!");
 * animation.stop();
 * animation.start();
 * ```
 */
export declare class ChalkAnimation {
    static readonly neon: (str: string, speed?: number, options?: any) => Animation;
    static readonly radar: (str: string, speed?: number, options?: any) => Animation;
    static readonly pulse: (str: string, speed?: number, options?: any) => Animation;
    static readonly glitch: (str: string, speed?: number, options?: any) => Animation;
    static readonly rainbow: (str: string, speed?: number, options?: any) => Animation;
    static readonly karaoke: (str: string, speed?: number, options?: any) => Animation;
    private static configure;
}
