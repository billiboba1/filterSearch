<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import ArrowDownIcon from '@/assets/svg/ArrowDownIcon.vue';
import CheckIcon from '@/assets/svg/CheckIcon.vue';

interface ISelectOption {
    label: string
    value: string | number
    disabled?: boolean
}

interface IProps {
    modelValue: string | number
    specs: ISelectOption[]
    placeholder?: string
    label?: string
    disabled?: boolean
}

interface IEmits {
    (e: 'update:modelValue', value: string | number): void
    (e: 'change', value: string | number): void
}

const props = withDefaults(defineProps<IProps>(), {
    placeholder: 'Выберите...',
    label: '',
    disabled: false,
})

const emit = defineEmits<IEmits>();

const isOpened = ref(false);

const options = computed(() => props.specs);

const displayValue = computed(() => {
    const selected = options.value.find(opt => opt.value === props.modelValue);
    return selected?.label || props.placeholder;
})

const classList = computed(() => ({
    'v-select--opened': isOpened.value,
    'v-select--disabled': props.disabled,
}))

const isSelected = (option: ISelectOption) => option.value === props.modelValue;

const optionClass = (option: ISelectOption) => ({
    'v-select__option--selected': isSelected(option),
    'v-select__option--disabled': option.disabled,
})

const toggleDropdown = () => {
    if (props.disabled) {
        return;
    }

    isOpened.value = !isOpened.value;
}

const selectOption = (option: ISelectOption) => {
    if (option.disabled) {
        return;
    }

    emit('update:modelValue', option.value);
    emit('change', option.value);
    isOpened.value = false;
}

const handleClickOutside = (event: MouseEvent) => {
    const target = event.target as HTMLElement;

    if (!target.closest('.v-select')) {
        isOpened.value = false;
    }
}

onMounted(() => {
    document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
})
</script>

<template lang="pug">
.v-select(:class="classList")
    label.v-select__label(v-if="label") {{ label }}

    .v-select__field(
        @click="toggleDropdown"
        :class="{ 'v-select__field--focused': isOpened }"
    )
        input.v-select__input(
            type="text"
            :value="displayValue"
            :placeholder="placeholder"
            readonly
            :disabled="disabled"
        )

        .v-select__arrow
            ArrowDownIcon.v-select__arrow-icon(:class="{ 'v-select__arrow-icon--rotated': isOpened }")

        transition(name="v-select-fade")
        .v-select__dropdown(v-if="isOpened")
            .v-select__dropdown-content
            .v-select__option(
                v-for="(option, index) in options"
                :key="index"
                :class="optionClass(option)"
                @click="selectOption(option)"
            )
                span.v-select__option-text {{ option.label }}
                CheckIcon.v-select__option-check(v-if="isSelected(option)")
</template>

<style lang="scss" scoped>
.v-select {
    // Блок v-select
    position: relative;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

    &:hover:not(&--disabled) {
        .v-select__field {
            border-color: #cbd5e0;
        }
    }

    &--opened {
        .v-select__field {
            border-color: #4299e1;
            box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.15);
        }
    }

    &--disabled {
        opacity: 0.6;

        .v-select__field {
            cursor: not-allowed;
            background: #f7fafc;
        }
    }

    &__label {
        display: block;
        margin-bottom: 6px;
        color: #4a5568;
        font-size: 14px;
        font-weight: 500;
    }

    &__field {
        position: relative;
        cursor: pointer;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        background: white;
        transition: all 0.2s ease;

        &--focused {
            border-color: #4299e1;
        }
    }

    &__input {
        width: 100%;
        padding: 10px 40px 10px 15px;
        border: none;
        background: transparent;
        font-size: 14px;
        color: #2d3748;
        cursor: pointer;
        outline: none;

        &:disabled {
            cursor: not-allowed;
        }

        &::placeholder {
            color: #a0aec0;
        }
    }

    &__arrow {
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: #a0aec0;
        pointer-events: none;
    }

    &__arrow-icon {
        width: 16px;
        height: 16px;
        transition: transform 0.2s ease;

        &--rotated {
            transform: rotate(180deg);
        }
    }

    &__dropdown {
        position: absolute;
        top: calc(100% + 4px);
        left: 0;
        right: 0;
        z-index: 1000;
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        overflow: hidden;
    }

    &__dropdown-content {
        max-height: 250px;
        overflow-y: auto;
        padding: 4px 0;
    }

    &__option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 15px;
        font-size: 14px;
        color: #4a5568;
        cursor: pointer;
        transition: background-color 0.2s;

        &:hover:not(&--disabled) {
            background: #f7fafc;
        }

        &--selected {
            background: #ebf8ff;
            color: #2c5282;
            font-weight: 500;

            .v-select__option-check {
                color: #4299e1;
            }
        }

        &--disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }
    }

    &__option-text {
        flex: 1;
    }

    &__option-check {
        width: 16px;
        height: 16px;
        margin-left: 10px;
    }
}

// Анимации для выпадающего списка
.v-select-fade-enter-active,
.v-select-fade-leave-active {
    transition: opacity 0.2s ease, transform 0.2s ease;
}

.v-select-fade-enter-from,
.v-select-fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}
</style>
