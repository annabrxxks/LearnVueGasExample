<script setup>
import { ref, computed } from 'vue';
import { useStoreGasPrices } from '../stores/gasPriceStore.js';

const props = defineProps({
  gasPrices: {
    type: Array,
    required: true
  }
})

const gasPriceData = useStoreGasPrices();
const tankSize = ref('')
const selectedIndex = ref('')

const selectedTierPrice = computed(() => {
  return props.gasPrices[selectedIndex.value]?.price ?? null
})

const totalPrice = computed(() => {
  if (tankSize.value && selectedTierPrice.value)
    return (tankSize.value * selectedTierPrice.value).toFixed(2);
  else
    return null;
})

function clear() {
  tankSize.value = ''
  selectedIndex.value = ''
}

function changeGasPrices() {
  gasPriceData.changePrices;
}
</script>

<template>
  <div>
    <div class="buttons">
      <div class="tier" v-for="(gasTier, i) in gasPrices">
        <input :value="gasTier.price" readonly/>
        <button class="gas-button" @click="selectedIndex = i">
          <h1>{{ gasTier.tier }}</h1>
        </button>
        <span :style="{ visibility: i === selectedIndex ? 'visible' : 'hidden' }" class="icon">&#9650</span>
        
      </div>

    </div>
    <div style="padding: 5px 15px" class="stacked">
      <label for="">Tank Size (gal):</label>
      <input type="text" placeholder="Enter value" v-model="tankSize"/>
    </div>

    <div class="total-price">
      <span>Price to fill your tank:</span>
      <h1>${{ totalPrice ? totalPrice : ''}}</h1>
    </div>
    <div class="buttons bottom">
      <button @click="clear()">Clear</button>
      <button @click="gasPriceData.changePrices">Change Gas Prices</button>
    </div>
    
    
  </div>
</template>

<style scoped>

.total-price {
  margin: 30px 15px;
  span {
    font-size: 1.2rem;
  }
  h1 {
    font-family: monospace;
    font-size: 3rem;
    margin-top: 10px;
    background-color: rgb(110, 165, 110);
    border-radius: 10px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    text-align: center;
  }
}

.bottom {
  button {
    padding: 8px;
    border-radius: 5px;
    font-size: 1rem;
  }
}
input {
  padding: 8px;
  font-size: 1.5rem;
  font-family: monospace;
}

.tier {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start !important;
  gap: 20px;

  input {
    text-align: center;
    max-width: 100px;
    background-color: rgb(110, 165, 110);
  }

  .icon {
    font-weight: bold;
    font-size: 1.2rem;
    color: rgb(110, 165, 110);
  }
}
.buttons {
  display: flex;
  gap: 40px;
  align-items: center;
  justify-content: center;
}
.gas-button {
  background-color: rgb(255, 255, 133);
  border-radius: 10px;
  color: black;
  border: solid 5px black;
  padding: 20px;
  cursor: pointer;

  h1 {
    font-weight: bold;
    font-size: 4rem;
  }
}
.gas-button:active{
  background-color: rgb(167, 167, 97);
}

input {
  padding: 8px;
  border-radius: 5px;
}

.stacked {
  font-size: 1.2rem;

  input {
    width: 100%;
    display: block;
    font-size: 1.5rem;
  }
}
</style>
