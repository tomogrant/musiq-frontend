type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>
type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

export interface IDj{
    id: number;
    name: string;
    genre: string;
    performanceIds: number[];

    editMode: boolean;
}

export type IDjNoId = PartialBy<IDj, 'id' | 'editMode'>;