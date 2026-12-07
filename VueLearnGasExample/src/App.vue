<script setup>
import GasPrices from './components/GasPrices.vue'
import { useStoreGasPrices } from './stores/gasPriceStore.js';
import { storeToRefs } from 'pinia'

const gasPrices = useStoreGasPrices();
const { getPrices: todaysPrices } = storeToRefs(gasPrices)

</script>

<template>
  <main>
    <GasPrices :gasPrices="todaysPrices" />
  </main>
</template>

<style scoped>

main {
  display: flex;
  align-items: center;
  justify-content: center;
}


</style>
