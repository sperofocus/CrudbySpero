<template lang="html">
  <div class="flex flex-col justify-center items-center">
    <h2 class="text-red-500 font-black text-5xl text-center m-7"> Mon Crud</h2>
  </div>

  <div class="ml-5 mr-5 mt-1 mb-5 mx-auto bg-white rounded-2xl p-5">
    <!-- Formulaire -->
    <div>
      <h2 class="text-center text-2xl mb-5">Ajouter un nouveau livre</h2>
      <form @submit.prevent="ajouterLivre"
        class="max-w-lg mx-auto bg-gray-100 p-8 shadow-lg shadow-green-200 rounded-lg space-y-5">

        <label class="block text-gray-700 text-2xl font-semibold mb-2" for="titre">Titre du livre:</label>
        <input :class="['w-full border-2 rounded-md px-4 py-2 focus:ring-3 focus:ring-blue-300',
          errors.titre ? 'border-red-500 focus:ring-red-500' : 'border-gray-300']"
          type="text" id="titre" placeholder="Titre du livre..." v-model="nouveauLivre.titre">
        <p v-if="errors.titre" class="text-red-500 text-sm mt-1 italic">{{ errors.titre }}</p>

        <label class="block text-gray-700 text-2xl font-semibold mb-2" for="auteur">Auteur du livre:</label>
        <input :class="['w-full border-2 rounded-md px-4 py-2 focus:ring-3 focus:ring-blue-300',
          errors.auteur ? 'border-red-500 focus:ring-red-500' : 'border-gray-300']"
          type="text" id="auteur" placeholder="Auteur du livre..." v-model="nouveauLivre.auteur">
        <p v-if="errors.auteur" class="text-red-500 text-sm mt-1 italic">{{ errors.auteur }}</p>

        <label class="block text-gray-700 text-2xl font-semibold mb-2" for="prix">Prix du livre:</label>
        <input :class="['w-full border-2 rounded-md px-4 py-2 focus:ring-3 focus:ring-blue-300',
          errors.prix ? 'border-red-500 focus:ring-red-500' : 'border-gray-300']"
          type="number" id="prix" placeholder="Prix du livre..." v-model="nouveauLivre.prix">
        <p v-if="errors.prix" class="text-red-500 text-sm mt-1 italic">{{ errors.prix }}</p>

        <label class="block text-gray-700 text-2xl font-semibold mb-2" for="categorie">Catégorie du livre:</label>
        <select :class="['w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-300',
          errors.categorie ? 'border-red-500 focus:ring-red-500' : 'border-gray-300']"
          id="categorie" v-model="nouveauLivre.categorie">
          <option value="">choisissez une catégorie</option>
          <option value="roman">Roman</option>
          <option value="science">Science</option>
          <option value="histoire">Histoire</option>
          <option value="sport">Sport</option>
          <option value="bd">BD</option>
        </select>
        <p v-if="errors.categorie" class="text-red-500 text-sm mt-1 italic">{{ errors.categorie }}</p>

        <button type="submit"
          class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Ajouter</button>
      </form>
    </div>

    <!-- Tableau -->
    <div class="overflow-x-auto mt-10 mb-5 bg-blue-400 p-5 rounded-lg">
      <h2 class="text-center text-2xl">Voici la liste de nos livres</h2>

      <table class="min-w-full border-2 border-black mt-6 rounded-lg overflow-hidden shadow-lg shadow-white">
        <thead class="bg-blue-700 text-white">
          <tr class="text-left text-1xl font-semibold uppercase tracking-wider">
            <th class="px-2 py-1 sm:px-6 sm:py-3">ID</th>
            <th class="px-2 py-1 sm:px-6 sm:py-3">Titre du livre</th>
            <th class="px-2 py-1 sm:px-6 sm:py-3">Auteur du livre</th>
            <th class="px-2 py-1 sm:px-6 sm:py-3">Prix du livre</th>
            <th class="px-2 py-1 sm:px-6 sm:py-3">Catégorie du livre</th>
            <th class="px-2 py-1 sm:px-6 sm:py-3">Actions</th>
          </tr>
        </thead>

        <tbody class="divide-y divide-gray-200 bg-white">
          <tr class="hover:bg-gray-50 transition" v-for="(livre, index) in livres" :key="livre.id">
            <td>{{ index + 1 }}</td>

            <td v-if="livreModif !== livre.id">{{ livre.titre }}</td>
            <td v-else><input class="w-full max-w-xs border rounded px-2 py-1" v-model="livre.titre"></td>

            <td v-if="livreModif !== livre.id">{{ livre.auteur }}</td>
            <td v-else><input class="w-full max-w-xs border rounded px-2 py-1" v-model="livre.auteur"></td>

            <td v-if="livreModif !== livre.id">{{ livre.prix }}</td>
            <td v-else><input class="w-full max-w-xs border rounded px-2 py-1" type="number" v-model="livre.prix"></td>

            <td v-if="livreModif !== livre.id">{{ livre.categorie }}</td>
            <td v-else><input class="w-full max-w-xs border rounded px-2 py-1" v-model="livre.categorie"></td>

            <td class="flex flex-col md:flex-row justify-center items-center space-x-5 space-y-1">
              <button class="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                v-if="livreModif !== livre.id" @click="modifierLivre(livre)">Modifier</button>
              <button class="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                v-else @click="validerModif">Valider</button>
              <button class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                @click="supprimerLivre(index)">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>


<script lang="ts">
import { defineComponent } from 'vue'
import { useLivresStore } from '../store/livres'

export default defineComponent({
  data() {
    return {
      nouveauLivre: {
        titre: '' as string,
        auteur: '' as string,
        prix: '' as string,
        categorie: '' as string
      },
      errors: {} as {
        titre?: string
        auteur?: string
        prix?: string
        categorie?: string
      }
    }
  },

  computed: {
    // On utilise directement le store
    store() {
      return useLivresStore()
    },
    livres() {
      return this.store.livres
    },
    livreModif() {
      return this.store.livreModif
    }
  },

  methods: {
    ajouterLivre() {
      this.errors = {}

      if (!this.nouveauLivre.titre) this.errors.titre = 'Le titre est requis.'
      if (!this.nouveauLivre.auteur) this.errors.auteur = "L'auteur est requis."
      if (!this.nouveauLivre.prix) this.errors.prix = 'Le prix est requis.'
      if (!this.nouveauLivre.categorie) this.errors.categorie = 'La catégorie est requise.'

      if (Object.keys(this.errors).length > 0) return

      this.store.ajouterLivre(this.nouveauLivre)
      this.nouveauLivre = { titre: '', auteur: '', prix: '', categorie: '' }
    },

    modifierLivre(livre: { id: number }) {
      this.store.modifierLivre(livre)
    },

    validerModif() {
      this.store.validerModif()
    },

    supprimerLivre(index: number) {
      this.store.supprimerLivre(index)
    }
  }
})
</script>
