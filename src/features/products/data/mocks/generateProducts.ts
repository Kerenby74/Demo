import { Product } from '../../domain/productModel.ts';

const names = [
    'Смартфон', 'Наушники', 'Ноутбук', 'Клавиатура', 'Мышь',
    'Монитор', 'Чехол', 'Зарядка', 'Пауэрбанк', 'Флешка'
];

export const generateProducts = (count: number): Product[] => {
    const products: Product[] = [];
    for (let i = 1; i <= count; i++) {
        const name = `${names[i % names.length]} ${i}`;
        const price = Math.floor(Math.random() * 5000) + 500; // 500–5500₽
        const stock = Math.floor(Math.random() * 10) + 1;    // 1–10 шт.
        products.push({ id: i, name, price, stock });
    }
    return products;
};