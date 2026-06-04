<script setup lang="ts">
import { useLivresStore } from '../store/livres'
const store = useLivresStore()
</script>

<template>
  <div class="ml-5 mr-5 mb-10 p-4 bg-gray-100 rounded-2xl">
    <h3 class="text-xl font-bold">Statistiques</h3>
    <p>Total de livres : {{ store.livres.length }}</p>
    <p>Catégorie en cours de modification : {{ store.livreModif }}</p>
  </div>
</template>
