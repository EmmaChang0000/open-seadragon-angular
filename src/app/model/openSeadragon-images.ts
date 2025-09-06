export interface IOpenSeadragonImages {
    type: string;
    url: string;
    name: string;
    description: string;
    levels?: Array<{
        url: string;
        width: number;
        height: number;
        scaleFactors?: number[];
    }>;
}