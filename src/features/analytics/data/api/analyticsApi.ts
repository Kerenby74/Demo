import { sleep } from "../../../../shared/utils/sleep.ts";

// Имитация отправки аналитического события
export const sendAnalyticsEvent = async (event: any): Promise<{ success: boolean }> => {
    await sleep(300);
    // случайный успех/неудача (80% успеха)
    const isSuccess = Math.random() < 0.8;
    if (!isSuccess) {
        console.warn('Analytics failed:', event);
        return { success: false };
    }
    console.log('Analytics sent:', event);
    return { success: true };
};