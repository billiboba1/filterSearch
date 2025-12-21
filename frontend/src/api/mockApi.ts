import type { ISearchParams, IApiResponse, ISearchResult } from '@/types/search'

const mockData: ISearchResult[] = [
    {
        id: 1,
        title: 'BMW 5-series',
        description: 'Современная классика улиц',
        brand: 'bmw',
        status: 'new',
        createdAt: '2024-01-15',
    },
    {
        id: 2,
        title: 'Mercedes S-class',
        description: 'Представительский длинный седан',
        brand: 'mercedes',
        status: 'used',
        createdAt: '2024-01-16',
    },
    {
        id: 3,
        title: 'Audi A6',
        description: 'Эстетичный эталон красоты',
        brand: 'audi',
        status: 'fire',
        createdAt: '2024-01-17',
    },
    {
        id: 4,
        title: 'BMW x5',
        description: 'Уверенный устоявшийся кроссовер',
        brand: 'bmw',
        status: 'crashed',
        createdAt: '2024-01-18',
    },
    {
        id: 6,
        title: 'Mercedes GLS',
        description: 'Представительский полноразмерный кроссовер',
        brand: 'mercedes',
        status: 'used',
        createdAt: '2024-01-19',
    },
    {
        id: 7,
        title: 'BMW 5-series',
        description: 'Современная классика улиц',
        brand: 'bmw',
        status: 'new',
        createdAt: '2024-01-15',
    },
    {
        id: 8,
        title: 'Mercedes S-class',
        description: 'Представительский длинный седан',
        brand: 'mercedes',
        status: 'used',
        createdAt: '2024-01-16',
    },
    {
        id: 9,
        title: 'Audi A6',
        description: 'Эстетичный эталон красоты',
        brand: 'audi',
        status: 'fire',
        createdAt: '2024-01-17',
    },
    {
        id: 10,
        title: 'BMW x5',
        description: 'Уверенный устоявшийся кроссовер',
        brand: 'bmw',
        status: 'crashed',
        createdAt: '2024-01-18',
    },
    {
        id: 11,
        title: 'Mercedes GLS',
        description: 'Представительский полноразмерный кроссовер',
        brand: 'mercedes',
        status: 'used',
        createdAt: '2024-01-19',
    },
    {
        id: 12,
        title: 'BMW 5-series',
        description: 'Современная классика улиц',
        brand: 'bmw',
        status: 'new',
        createdAt: '2024-01-15',
    },
    {
        id: 13,
        title: 'Mercedes S-class',
        description: 'Представительский длинный седан',
        brand: 'mercedes',
        status: 'used',
        createdAt: '2024-01-16',
    },
    {
        id: 14,
        title: 'Audi A6',
        description: 'Эстетичный эталон красоты',
        brand: 'audi',
        status: 'fire',
        createdAt: '2024-01-17',
    },
    {
        id: 16,
        title: 'BMW x5',
        description: 'Уверенный устоявшийся кроссовер',
        brand: 'bmw',
        status: 'crashed',
        createdAt: '2024-01-18',
    },
    {
        id: 17,
        title: 'Mercedes GLS',
        description: 'Представительский полноразмерный кроссовер',
        brand: 'mercedes',
        status: 'used',
        createdAt: '2024-01-19',
    },
]

export const mockApi = {
    search: async (params: ISearchParams): Promise<IApiResponse> => {

        await new Promise((resolve) => setTimeout(resolve, 300))

        let filtered = [...mockData]

        if (params.brand) {
            filtered = filtered.filter((item) => item.brand === params.brand)
        }

        if (params.status) {
            filtered = filtered.filter((item) => item.status === params.status)
        }

        if (params.search) {
            const searchLower = params.search.toLowerCase()
            filtered = filtered.filter(
                (item) =>
                item.title.toLowerCase().includes(searchLower) ||
                item.description.toLowerCase().includes(searchLower),
            )
        }

        // Пагинация
        const start = (params.page - 1) * params.limit
        const end = start + params.limit
        const paginatedData = filtered.slice(start, end)

        return {
            data: paginatedData,
            total: filtered.length,
        }
    },
}
