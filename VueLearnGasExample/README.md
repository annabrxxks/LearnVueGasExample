# VueLearnGasExample

This template should help get you started developing with Vue 3 in Vite.

## Pinia Store

stores/gasPriceStore.js stores all the different gas price possibilities and returns today's prices.
It also defines a method to switch today's prices.

# Components: App.vue (parent) and GasPrices.vue (child)

You can see how Vue's reactivity works with ref() and computed()
You can see how conditional rendering works with v-for and v-if
You can see how 2-way binding works with v-model (tank size)
You can see how the parent passes data to the child component using props(). In this case, it's getting the data from the Pinia store

The parent component (App.vue) passes Today's Gas Prices to the child component (GasPrices.vue) from the gasPriceStore.js 
The child component allows you to change the parameters (type of gas & tank size), and returns a computed value for the total price to fill up your tank.
You can also hit the buttons to clear your parameter selections or change the gas prices.

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

