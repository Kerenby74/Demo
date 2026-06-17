import { generateProducts } from '../mocks/generateProducts.ts';
import { sleep } from '../../../../shared/utils/sleep.ts';

const allProducts = generateProducts(1000);

export const productsApi = {
    getProductsList: async (page: number = 1, limit: number = 20) => {
        await sleep(500); // имитация задержки
        const start = (page - 1) * limit;
        const end = start + limit;
        const items = allProducts.slice(start, end);
        const hasMore = end < allProducts.length;
        return { items, hasMore, total: allProducts.length };
    },
};