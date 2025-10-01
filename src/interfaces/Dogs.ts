export interface Dog{
    id: string;
    type: string;
    attributes: {
        name: string;
        description: string;
        hypoallergenic :boolean;
        life:  {
            min: number;
            max: number;
        };
    };
}