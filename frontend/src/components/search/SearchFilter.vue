<script setup lang="ts">
import { reactive, watch } from 'vue';
import { debounce } from 'lodash-es';
import VSelect from '@/components/ui/VSelect.vue';
import SearchIcon from '@/assets/svg/SearchIcon.vue';
import type { IFilterState } from '@/types/search';

// Текстовые константы
const TEXT_CONSTANTS = {
    title: 'Фильтры поиска',
    subtitle: 'Настройте параметры поиска',
    brand: {
        label: 'Бренд',
        placeholder: 'Выберите категорию',
    },
    status: {
        label: 'Состояние',
        placeholder: 'Выберите состояние',
    },
    search: {
        label: 'Текстовый поиск',
        placeholder: 'Введите ключевые слова...',
    },
    buttons: {
        search: 'Поиск',
        reset: 'Сбросить',
    },
} as const;

// Константы для опций селекторов
const SELECT_OPTIONS = {
    categories: [
        { label: 'Все бренды', value: '' },
        { label: 'BMW', value: 'bmw' },
        { label: 'Mercedes', value: 'mercedes' },
        { label: 'Audi', value: 'audi' },
    ] as const,
    statuses: [
        { label: 'Все состояния', value: '' },
        { label: 'Новый', value: 'new' },
        { label: 'Вторичка', value: 'used' },
        { label: 'Побита', value: 'crashed' },
        { label: 'Огонь', value: 'fire' },
    ] as const,
} as const;

interface IProps {
    filters: IFilterState
    loading?: boolean
};

interface IEmits {
    (e: 'update:filters', filters: IFilterState): void
    (e: 'reset'): void
};

const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();

const localFilters = reactive({ ...props.filters });

const emitFilters = () => {
    emit('update:filters', { ...localFilters });
};

const handleReset = () => {
    localFilters.brand = '';
    localFilters.status = '';
    localFilters.search = '';
    localFilters.page = 1;
    emit('reset');
};

const onSearchInput = debounce(emitFilters, 500);

watch(() => props.filters, (newFilters) => {
    Object.assign(localFilters, newFilters);
}, {
    deep: true,
});
</script>

<template lang="pug">
.search-filter
    .search-filter__header
        h2.search-filter__title {{ TEXT_CONSTANTS.title }}
        p.search-filter__subtitle {{ TEXT_CONSTANTS.subtitle }}

    .search-filter__wrapper
        .search-filter__group
            label.search-filter__label {{ TEXT_CONSTANTS.brand.label }}
            VSelect.search-filter__select(
                v-model="localFilters.brand"
                :specs="SELECT_OPTIONS.categories"
                :placeholder="TEXT_CONSTANTS.brand.placeholder"
                @change="emitFilters"
            )

        .search-filter__group
            label.search-filter__label {{ TEXT_CONSTANTS.status.label }}
            VSelect.search-filter__select(
                v-model="localFilters.status"
                :specs="SELECT_OPTIONS.statuses"
                :placeholder="TEXT_CONSTANTS.status.placeholder"
                @change="emitFilters"
            )

        .search-filter__group.search-filter__group--search
            label.search-filter__label {{ TEXT_CONSTANTS.search.label }}
            .search-filter__input-wrapper
                input.search-filter__input(
                    v-model="localFilters.search"
                    type="text"
                    :placeholder="TEXT_CONSTANTS.search.placeholder"
                    @input="onSearchInput"
                )
                SearchIcon.search-filter__icon

    .search-filter__actions
        button.search-filter__btn.search-filter__btn--search(
            @click="emitFilters"
            :disabled="loading"
        )
            span.search-filter__btn-text {{ TEXT_CONSTANTS.buttons.search }}
            SearchIcon.search-filter__btn-icon

        button.search-filter__btn.search-filter__btn--reset(
            @click="handleReset"
            :disabled="loading"
        )
            span.search-filter__btn-text {{ TEXT_CONSTANTS.buttons.reset }}
</template>

<style lang="scss" scoped>
.search-filter {
    background: #f8fafc;
    border-radius: 10px;
    padding: 25px;
    border: 1px solid #e2e8f0;

    &__header {
        margin-bottom: 25px;
    }

    &__title {
        margin: 0 0 8px 0;
        color: #2d3748;
        font-size: 20px;
        font-weight: 600;
    }

    &__subtitle {
        margin: 0;
        color: #718096;
        font-size: 14px;
    }

    &__wrapper {
        display: flex;
        gap: 20px;
        margin-bottom: 20px;
    }

    &__group {
        flex-grow: 1;
        max-width: calc((100% - 80px) / 3);
    }

    &__label {
        display: block;
        margin-bottom: 8px;
        color: #4a5568;
        font-size: 14px;
        font-weight: 500;
    }

    &__select {
        width: 100%;
    }

    &__input-wrapper {
        position: relative;
    }

    &__input {
        width: 100%;
        padding: 10px 40px 10px 15px;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        font-size: 14px;
        transition: all 0.2s;

        &:focus {
            outline: none;
            border-color: #4299e1;
            box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.15);
        }

        &::placeholder {
            color: #a0aec0;
        }
    }

    &__icon {
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        width: 16px;
        height: 16px;
        color: #a0aec0;
        pointer-events: none;
    }

    &__actions {
        display: flex;
        gap: 12px;
        padding-top: 15px;
        border-top: 1px solid #e2e8f0;
    }

    &__btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 10px 20px;
        border: none;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s ease;

        &:disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }

        &--search {
            background: #4299e1;
            color: #ffffff;

            &:hover:not(:disabled) {
                background: #3182ce;
            }
        }

        &--reset {
            background: white;
            color: #718096;
            border: 1px solid #e2e8f0;

            &:hover:not(:disabled) {
                background: #f7fafc;
                border-color: #cbd5e0;
            }
        }
    }

    &__btn-icon {
        width: 16px;
        height: 16px;
    }
}
</style>
