<script setup lang="ts">
import { reactive, ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import SearchLayout from '@/layouts/SearchLayout.vue';
import SearchFilter from '@/components/search/SearchFilter.vue';
import SearchResults from '@/components/search/SearchResults.vue';
import ArrowPrevIcon from '@/assets/svg/ArrowPrevIcon.vue';
import ArrowNextIcon from '@/assets/svg/ArrowNextIcon.vue';
import { mockApi } from '@/api/mockApi';
import type { IFilterState } from '@/types/search';
import { useUrlParams } from '@/composables/useUrlParams';

// Текстовые константы
const TEXT_CONSTANTS = {
    pagination: {
        prevButton: 'Предыдущая страница',
        nextButton: 'Следующая страница',
    },
    loading: 'Загрузка результатов...',
} as const;

const route = useRoute();
const router = useRouter();

const filters = reactive<IFilterState>({
    brand: '',
    status: '',
    search: '',
    page: 1,
});

const { loadFiltersFromUrl, saveFiltersToUrl } = useUrlParams();

const results = ref<any[]>([]);
const totalResults = ref(0);
const loading = ref(false);

const totalPages = computed(() => Math.ceil(totalResults.value / 10));

const loadResults = async () => {
    loading.value = true;

    try {
        const response = await mockApi.search({
            ...filters,
            limit: 10,
        });

        results.value = response.data;
        totalResults.value = response.total;
    } catch (error) {
        console.error('[searchPage/loadResults]:', error);
        results.value = [];
        totalResults.value = 0;
    } finally {
        loading.value = false;
    }
};

const handleFiltersChange = (newFilters: IFilterState) => {
    Object.assign(filters, newFilters);
    filters.page = 1;
    saveFiltersToUrl(filters);
    loadResults();
};

const handlePageChange = (page: number) => {
    filters.page = page;
    saveFiltersToUrl(filters);
    loadResults();

    window.scrollTo({
        top: 400,
        behavior: 'smooth',
    });
};

const handleReset = () => {
    Object.assign(filters, {
        brand: '',
        status: '',
        search: '',
        page: 1,
    });
    router.replace({ query: {} });
    loadResults();
};

const getVisiblePages = () => {
    const current = filters.page;
    const total = totalPages.value;
    const pages: (number | string)[] = [];

    if (total <= 7) {
        for (let i = 1; i <= total; i++) pages.push(i);
    } else {
        if (current <= 4) {
            for (let i = 1; i <= 5; i++) {
                pages.push(i);
            }

            pages.push('...');
            pages.push(total);
        } else if (current >= total - 3) {
            pages.push(1);
            pages.push('...');

            for (let i = total - 4; i <= total; i++) {
                pages.push(i);
            }
        } else {
            pages.push(1);
            pages.push('...');

            for (let i = current - 1; i <= current + 1; i++) {
                pages.push(i);
            }
            pages.push('...');
            pages.push(total);
        }
    }

    return pages;
};

onMounted(() => {
    const urlFilters = loadFiltersFromUrl();
    Object.assign(filters, urlFilters);
    loadResults();
});
</script>

<template lang="pug">
SearchLayout
    .search-page
        .search-page__container
            SearchFilter.search-page__filter(
                :filters="filters"
                :loading="loading"
                @update:filters="handleFiltersChange"
                @reset="handleReset"
            )

            .search-page__results
                SearchResults.search-page__results-list(
                    :items="results"
                    :total-items="totalResults"
                    :loading="loading"
                )

                .search-page__pagination(v-if="totalPages > 1")
                    .search-page__pagination-controls
                        button.search-page__pagination-btn.search-page__pagination-btn--prev(
                            :disabled="filters.page === 1"
                            @click="handlePageChange(filters.page - 1)"
                            :title="TEXT_CONSTANTS.pagination.prevButton"
                        )
                            ArrowPrevIcon.search-page__pagination-icon

                        .search-page__pagination-numbers
                            template(v-if="totalPages <= 7")
                                button.search-page__pagination-btn(
                                    v-for="pageNum in totalPages"
                                    :key="pageNum"
                                    :class="{ 'search-page__pagination-btn--active': pageNum === filters.page }"
                                    @click="handlePageChange(pageNum)"
                                ) {{ pageNum }}
                            template(v-else)
                                button.search-page__pagination-btn(
                                    v-for="pageNum in getVisiblePages()"
                                    :key="pageNum"
                                    :class="{ 'search-page__pagination-btn--active': pageNum === filters.page, 'search-page__pagination-btn--ellipsis': pageNum === '...' }"
                                    @click="pageNum !== '...' && handlePageChange(pageNum)"
                                    :disabled="pageNum === '...'"
                                ) {{ pageNum }}

                        button.search-page__pagination-btn.search-page__pagination-btn--next(
                            :disabled="filters.page === totalPages"
                            @click="handlePageChange(filters.page + 1)"
                            :title="TEXT_CONSTANTS.pagination.nextButton"
                        )
                            ArrowNextIcon.search-page__pagination-icon
</template>

<style lang="scss" scoped>
.search-page {
    &__container {
        background: white;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        padding: 30px;
        margin-bottom: 30px;
    }

    &__results {
        margin-top: 30px;
        border-top: 1px solid #eef2f7;
        padding-top: 30px;
    }

    &__pagination {
        margin-top: 30px;
        padding-top: 20px;
        border-top: 1px solid #eef2f7;
    }

    &__pagination-controls {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        margin-bottom: 15px;
    }

    &__pagination-numbers {
        display: flex;
        gap: 4px;
    }

    &__pagination-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 40px;
        height: 40px;
        padding: 0 12px;
        border: 1px solid #e2e8f0;
        background: white;
        border-radius: 8px;
        color: #4a5568;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s ease;

        &:hover:not(:disabled):not(&--active) {
            background: #3182ce;
            border-color: #cbd5e0;
        }

        &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        &--active {
            background: #4299e1;
            border-color: #4299e1;
            color: #ffffff;
        }

        &--ellipsis {
            background: transparent;
            border: none;
            cursor: default;
            min-width: 24px;

            &:hover {
                background: transparent;
            }
        }

        &--prev,
        &--next {
            .search-page__pagination-icon {
                width: 16px;
                height: 16px;
                stroke-width: 2;
            }

            &:hover:not(:disabled) {
                background: #3182ce;
                color: #ffffff;
            }
        }
    }

    &__pagination-info {
        display: flex;
        justify-content: space-between;
        color: #718096;
        font-size: 14px;
        padding: 0 10px;
    }

    &__pagination-count,
    &__pagination-current {
        padding: 4px 8px;
        background: #f7fafc;
        border-radius: 6px;
    }
}
</style>
