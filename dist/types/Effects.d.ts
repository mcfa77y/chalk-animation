export interface Color2Options {
    primaryHexColor: string;
    secondaryHexColor: string;
}
export interface Color1Options {
    primaryHexColor: string;
}
export declare class Effects {
    static readonly longHsv: {
        interpolation: "hsv";
        hsvSpin: "long";
    };
    static readonly glitchChars = "x*0987654321[]0-~@#(____!!!!\\|?????....0000\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t";
    static rainbow(str: string, frame: number, _options: any): string;
    static pulse(str: string, frame: number, options?: Color2Options): string;
    static glitch(str: string, frame: number, options?: Color1Options): string;
    static radar(str: string, frame: number, options?: Color1Options): string;
    static neon(str: string, frame: number, options?: Color2Options): string;
    static karaoke(str: string, frame: number, options?: Color2Options): string;
}
