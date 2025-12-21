import { reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { IFilterState } from '@/types/search'

export function useUrlParams() {
    const route = useRoute()
    const router = useRouter()

    const loadFiltersFromUrl = (): IFilterState => {
        const query = route.query

        return reactive({
            brand: Array.isArray(query.brand) ? query.brand[0] || '' : query.brand || '',
            status: Array.isArray(query.status) ? query.status[0] || '' : query.status || '',
            search: Array.isArray(query.search) ? query.search[0] || '' : query.search || '',
            page: parseInt(Array.isArray(query.page) ? query.page[0] : query.page || '1'),
        })
    }

    const saveFiltersToUrl = (filters: IFilterState) => {
        const query: Record<string, string> = {}

        if (filters.brand) {
            query.brand = filters.brand;
        }

        if (filters.status) {
            query.status = filters.status;
        }

        if (filters.search) {
            query.search = filters.search;
        }

        if (filters.page > 1) {
            query.page = filters.page.toString();
        }

        router.push({ query })
    }

    return {
        loadFiltersFromUrl,
        saveFiltersToUrl,
    }
}
