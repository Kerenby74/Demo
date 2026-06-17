import { useStore } from '../../../../stores/StoreContext';

export const useOptions = () => {
    const { optionsStore } = useStore();

    return {
        availableOptions: optionsStore.availableOptions,
        selectedOptions: optionsStore.getSelectedOptions(),
        toggleOption: optionsStore.toggleOption.bind(optionsStore),
        selectedOptionIds: optionsStore.selectedOptionIds,
    };
};