type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>
type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

export interface IPerformance{
    id: number;
    name: string;
    genre: string;
    djIds: number[];

    editMode: boolean;
}

export type IPerformanceNoId = PartialBy<IPerformance, 'id' | 'editMode'>;