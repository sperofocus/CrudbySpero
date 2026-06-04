import { defineStore } from 'pinia'

export const useLivresStore = defineStore('livres', {
  state: () => ({
    livres: [] as {
      id: number
      titre: string
      auteur: string
      prix: string
      categorie: string
    }[],
    livreModif: null as number | null
  }),
  actions: {
    ajouterLivre(livre: { titre: string; auteur: string; prix: string; categorie: string }) {
      const id = Date.now()
      this.livres.push({ id, ...livre })
    },
    supprimerLivre(index: number) {
      this.livres.splice(index, 1)
    },
    modifierLivre(livre: { id: number }) {
      this.livreModif = livre.id
    },
    validerModif() {
      this.livreModif = null
    }
  }
})
