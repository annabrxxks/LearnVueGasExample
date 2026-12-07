import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useStoreGasPrices = defineStore('gasPriceStore', {
    state: () => {
        return {
            prices: [
                [
                    {
                        tier: 87,
                        price: 2.88
                    },
                    {
                        tier: 89,
                        price: 3.01
                    },
                    {
                        tier: 93,
                        price: 3.55
                    }
                ],
                [
                    {
                        tier: 87,
                        price: 3.18
                    },
                    {
                        tier: 89,
                        price: 3.77
                    },
                    {
                        tier: 93,
                        price: 4.22
                    }
                ],
                [
                    {
                        tier: 87,
                        price: 2.55
                    },
                    {
                        tier: 89,
                        price: 2.98
                    },
                    {
                        tier: 93,
                        price: 3.73
                    }
                ],
            ],
            todaysPriceIndex: 0
        }
    },
    getters: {
        getPrices() {
            return this.prices.at(this.todaysPriceIndex)
        }
    },
    actions: {
        changePrices() {
            this.todaysPriceIndex = (this.todaysPriceIndex + 1) % this.prices.length;
        }
    }
})