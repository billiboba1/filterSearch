<script setup lang="ts">
import type { ISearchResult } from '@/types/search';

// Текстовые константы
const TEXT_CONSTANTS = {
    loading: 'Загрузка результатов...',
    notFound: 'Ничего не найдено',
    found: (count: number) => `Найдено: ${count}`,
    lotCreated: 'Лот создан:',
} as const;

// Константы для форматирования данных
const FORMATTED_DATA = {
    status: {
        new: 'Новый',
        used: 'Вторичка',
        crashed: 'Побита',
        fire: 'Огонь',
    } as const,
    brand: {
        bmw: 'BMW',
        mercedes: 'Mercedes',
        audi: 'Audi',
    } as const,
} as const;

interface IProps {
    items: ISearchResult[]
    totalItems: number
    loading?: boolean
};

defineProps<IProps>();

const formatDate = (dateString: string) => {
    return `${TEXT_CONSTANTS.lotCreated} ${new Date(dateString).toLocaleDateString('ru-RU')}`;
};
</script>

<template lang="pug">
.search-results
    .search-results__loading(v-if="loading")
        .search-results__loading-spinner
        .search-results__loading-text {{ TEXT_CONSTANTS.loading }}

    .search-results__empty(v-else-if="!items.length")
        p.search-results__empty-text {{ TEXT_CONSTANTS.notFound }}

    .search-results__wrapper(v-else)
        .search-results__info {{ TEXT_CONSTANTS.found(totalItems) }}

        .search-results__list
            .search-results__item(
                v-for="item in items"
                :key="item.id"
            )
                .search-results__item-header
                    h3.search-results__item-title {{ item.title }}
                    span.search-results__status(
                        :class="`search-results__status--${item.status}`"
                    ) {{ FORMATTED_DATA.status[item.status] }}

                p.search-results__item-description {{ item.description }}

                .search-results__item-footer
                    span.search-results__brand {{ FORMATTED_DATA.brand[item.brand] }}
                    span.search-results__date {{ formatDate(item.createdAt) }}
</template>

<style lang="scss" scoped>
.search-results {
    background: white;
    padding: 20px;
    border-radius: 8px;
    border: 1px solid #dee2e6;

    &__info {
        margin-bottom: 20px;
        padding-bottom: 10px;
        border-bottom: 1px solid #dee2e6;
        color: #495057;
        font-weight: 500;
    }

    &__empty {
        text-align: center;
        padding: 40px;
        color: #6c757d;
    }

    &__empty-text {
        margin: 0;
    }

    &__list {
        display: grid;
        gap: 15px;
    }

    &__loading {
        width: 100%;
        height: 300px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    }

    &__loading-spinner {
        width: 50px;
        height: 50px;
        border: 3px solid #e2e8f0;
        border-top-color: #4299e1;
        border-radius: 50%;
        animation: search-results-spin 1s linear infinite;
        margin-bottom: 20px;
    }

    &__loading-text {
        color: #4a5568;
        font-size: 16px;
        font-weight: 500;
    }

    &__item {
        padding: 15px;
        border: 1px solid #e9ecef;
        border-radius: 6px;
        transition: all 0.2s;

        &:hover {
            border-color: #007bff;
            background-color: #f8f9fa;
        }
    }

    &__item-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
    }

    &__item-title {
        margin: 0;
        font-size: 16px;
        color: #212529;
    }

    &__status {
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 500;

        &--new {
            background-color: #d4edda;
            color: #155724;
        }

        &--crashed {
            background-color: #f8d7da;
            color: #721c24;
        }

        &--used {
            background-color: #fff3cd;
            color: #856404;
        }

        &--fire {
            background-color: #FF0000;
            color: #FFFFFF;
        }
    }

    &__item-description {
        margin: 0 0 10px 0;
        color: #6c757d;
        font-size: 14px;
        line-height: 1.5;
    }

    &__item-footer {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        color: #868e96;
    }

    &__brand {
        background: #e9ecef;
        padding: 2px 8px;
        border-radius: 10px;
    }
}

@keyframes search-results-spin {
    to {
        transform: rotate(360deg);
    }
}
</style>
