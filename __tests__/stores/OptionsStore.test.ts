import { OptionsStore } from '../../src/features/options/data/stores/optionsStore';
import { DEFAULT_OPTIONS } from '../../src/features/options/domain/optionsModel';
import { RootStore } from '../../src/stores/RootStore';
import { runInAction } from 'mobx';

describe('OptionsStore', () => {
    let optionsStore: OptionsStore;

    beforeEach(() => {
        const rootStore = new RootStore();
        optionsStore = rootStore.optionsStore;
        runInAction(() => {
            optionsStore.selectedOptionIds = [];
        });
        jest.clearAllMocks();
    });

    describe('toggleOption', () => {
        test('добавляет опцию, если её нет', () => {
            const optionId = DEFAULT_OPTIONS[0].id;
            optionsStore.toggleOption(optionId);
            expect(optionsStore.selectedOptionIds).toContain(optionId);
        });

        test('удаляет опцию, если она уже выбрана', () => {
            const optionId = DEFAULT_OPTIONS[0].id;
            optionsStore.toggleOption(optionId);
            expect(optionsStore.selectedOptionIds).toContain(optionId);
            optionsStore.toggleOption(optionId);
            expect(optionsStore.selectedOptionIds).not.toContain(optionId);
        });
    });

    describe('getSelectedOptions', () => {
        test('возвращает выбранные опции', () => {
            const option1 = DEFAULT_OPTIONS[0];
            const option2 = DEFAULT_OPTIONS[1];

            optionsStore.toggleOption(option1.id);
            optionsStore.toggleOption(option2.id);

            const selected = optionsStore.getSelectedOptions();
            expect(selected).toHaveLength(2);
            expect(selected).toContainEqual(option1);
            expect(selected).toContainEqual(option2);
        });

        test('возвращает пустой массив, если ничего не выбрано', () => {
            expect(optionsStore.getSelectedOptions()).toEqual([]);
        });
    });
});