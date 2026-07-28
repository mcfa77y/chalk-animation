import { FrameRate } from "./FrameRate";
import type { AnimationFN } from "./types";
export declare class Animation extends FrameRate {
    lines: number;
    text: string[];
    stopped: boolean;
    initialized: boolean;
    effect: AnimationFN;
    options: any;
    static readonly LINE_BREAKS: RegExp;
    constructor(effect: AnimationFN, str: string, delay?: number, speed?: number, options?: any);
    render(): void;
    nextFrame(): string;
    readonly replace: (str: string) => this;
    readonly stop: () => this;
    readonly start: () => this;
}
