// Имитация отправки заказа
export const submitOrder = async (_orderData: any): Promise<{ success: boolean; error?: string }> => {
    await new Promise<void>(resolve => setTimeout(() => resolve(), 1000));

    // Имитация различных ошибок
    const errors = [
        null, // успех
        'Сервис недоступен',
        'Недостаточно товара на складе',
        'Не достигнута минимальная сумма для покупки',
    ];
    const randomError = errors[Math.floor(Math.random() * errors.length)];

    if (randomError) {
        return { success: false, error: randomError };
    }
    return { success: true };
};