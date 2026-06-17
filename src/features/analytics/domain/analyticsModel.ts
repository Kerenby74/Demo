export interface AnalyticsEvent {
    type: 'CART_CHANGE' | 'OPTIONS_CHANGE' | 'ORDER_SUBMIT';
    payload: any;
    timestamp: number;
}