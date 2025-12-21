export interface IFilterState {
    brand: string
    status: string
    search: string
    page: number
};

export type statusTypes = 'new' | 'used' | 'crashed' | 'fire';

export interface ISearchResult {
    id: number
    title: string
    description: string
    brand: string
    status: statusTypes
    createdAt: string
};

export interface ISearchParams extends IFilterState {
    limit: number
};

export interface IApiResponse {
    data: ISearchResult[]
    total: number
};
