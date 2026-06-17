export interface OrderOption {
    id: string;
    title: string;
    description?: string;
}

export const DEFAULT_OPTIONS: OrderOption[] = [
    { id: 'leave_at_door', title: 'Оставить у двери' },
    { id: 'call_on_delivery', title: 'Позвонить при доставке' },
];