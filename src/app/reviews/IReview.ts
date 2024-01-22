type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>
type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

export interface IReview{
    id: string;
    performanceId: number;
    title: string;
    text: string;
    rating: number;

    editMode: boolean;
}

export type IReviewNoId = PartialBy<IReview, 'id' | 'editMode'>;