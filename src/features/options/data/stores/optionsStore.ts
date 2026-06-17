import { makeAutoObservable } from 'mobx';
import { RootStore } from '../../../../stores/RootStore.ts';
import { DEFAULT_OPTIONS, OrderOption } from '../../domain/optionsModel.ts';

export class OptionsStore {
    selectedOptionIds: string[] = [];
    availableOptions: OrderOption[] = DEFAULT_OPTIONS;
    rootStore: RootStore;

    constructor(rootStore: RootStore) {
        this.rootStore = rootStore;
        makeAutoObservable(this);
    }

    toggleOption(id: string) {
        if (this.selectedOptionIds.includes(id)) {
            this.selectedOptionIds = this.selectedOptionIds.filter(i => i !== id);
        } else {
            this.selectedOptionIds.push(id);
        }
    }

    getSelectedOptions(): OrderOption[] {
        return this.availableOptions.filter(opt => this.selectedOptionIds.includes(opt.id));
    }
}