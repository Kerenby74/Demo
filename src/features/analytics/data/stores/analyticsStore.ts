import { makeAutoObservable, reaction, runInAction } from 'mobx';
import { RootStore } from '../../../../stores/RootStore.ts';
import { sendAnalyticsEvent } from '../api/analyticsApi.ts';
import { Product } from '../../../products/domain/productModel.ts';
import { OrderOption } from '../../../options/domain/optionsModel.ts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../../../../shared/constants/storageKeys.ts';

export class AnalyticsStore {
    rootStore: RootStore;
    lastEventStatus: 'success' | 'failed' | null = null;
    pendingEvents: any[] = [];

    constructor(rootStore: RootStore) {
        this.rootStore = rootStore;
        makeAutoObservable(this);
        this.setupReactions();
        this.loadPendingEvents();
    }

    private setupReactions() {
        reaction(
            () => {
                const cartItems = this.rootStore.cartStore.cartItemsWithProducts || [];
                return {
                    // Используем type guard для фильтрации null
                    items: cartItems
                        .map(item => {
                            if (!item || !item.product) return null;
                            return { ...item.product, quantity: item.quantity };
                        })
                        .filter((item): item is Product & { quantity: number } => item !== null),
                    options: this.rootStore.optionsStore.getSelectedOptions() || [],
                };
            },
            (snapshot) => {
                // Если нет изменений – пропускаем
                if (snapshot.items.length === 0 && snapshot.options.length === 0) return;
                this.trackChange(snapshot.items, snapshot.options);
            },
            { delay: 300 }
        );
    }

    private async trackChange(items: (Product & { quantity: number })[], options: OrderOption[]) {
        const event = {
            type: 'CART_OR_OPTIONS_CHANGE',
            payload: {
                items,
                options,
            },
            timestamp: Date.now(),
        };
        await this.sendEvent(event);
    }

    private async sendEvent(event: any) {
        await this.processQueue();

        try {
            const result = await sendAnalyticsEvent(event);
            if (result.success) {
                runInAction(() => {
                    this.lastEventStatus = 'success';
                    console.log(`Analytics event ${event.type}: sent`);
                });
                await this.processQueue();
            } else {
                await this.addToQueue(event);
            }
        } catch (error) {
            console.error(`Error sending analytics event ${event.type}:`, error);
            await this.addToQueue(event);
        }
    }

    private async addToQueue(event: any) {
        runInAction(() => {
            this.pendingEvents.push(event);
            this.lastEventStatus = 'failed';
            console.warn(`Analytics event ${event.type}: added to queue (${this.pendingEvents.length} pending)`);
        });
        await this.savePendingEvents();
    }

    private async processQueue() {
        if (this.pendingEvents.length === 0) return;

        console.log(`Processing ${this.pendingEvents.length} pending analytics events...`);
        const eventsToSend = [...this.pendingEvents];
        runInAction(() => {
            this.pendingEvents = [];
        });
        await this.savePendingEvents();

        const failedEvents: any[] = [];
        for (const event of eventsToSend) {
            try {
                const result = await sendAnalyticsEvent(event);
                if (!result.success) {
                    failedEvents.push(event);
                    console.warn(`Pending event ${event.type}: send failed`);
                } else {
                    console.log(`Pending event ${event.type}: sent`);
                }
            } catch (error) {
                failedEvents.push(event);
                console.error(`Error sending pending event ${event.type}:`, error);
            }
        }

        if (failedEvents.length > 0) {
            runInAction(() => {
                this.pendingEvents = [...this.pendingEvents, ...failedEvents];
                console.warn(`${failedEvents.length} events remain in queue`);
            });
            await this.savePendingEvents();
        } else {
            console.log('All pending events processed successfully');
        }
    }

    private async loadPendingEvents() {
        try {
            const stored = await AsyncStorage.getItem(STORAGE_KEYS.ANALYTICS_PENDING_EVENTS);
            if (stored) {
                const events = JSON.parse(stored);
                runInAction(() => {
                    this.pendingEvents = events;
                    console.log(`Loaded ${events.length} pending events from storage`);
                });
                await this.processQueue();
            }
        } catch (error) {
            console.error('Failed to load pending events:', error);
        }
    }

    private async savePendingEvents() {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.ANALYTICS_PENDING_EVENTS, JSON.stringify(this.pendingEvents));
        } catch (error) {
            console.error('Failed to save pending events:', error);
        }
    }
}