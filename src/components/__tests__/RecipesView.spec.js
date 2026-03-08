import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import RecipesView from '../../views/RecipesView.vue'
import { createPinia, setActivePinia } from 'pinia'
import { useReceptStore } from '../../stores/receptek'

describe('RecipesView', () => {
  it('megjeleníti a főcímet és recept címét', () => {
    // Pinia inicializálása
    const pinia = createPinia()
    setActivePinia(pinia)

    // store mock adatokkal
    const store = useReceptStore()
    store.receptek = [
      {
      id: 1,
      title: "Mézes-Mustáros Sült Csirke",
      category: "Főétel",
      time: "50 perc",
      difficulty: "Közepes",
      image: "No-Image.png",
      desc: "Omlós csirkemell aranybarna mázzal, sült gyökérzöldségekkel tálalva.",
      instructions: "Keverd össze a mézet, mustárt és fokhagymát. Kend be a húst, majd süsd 180°C-on 40 percig, amíg a máz karamellizálódik."
    },
    {
      id: 2,
      title: "Erdei Gyümölcsös Sajttorta",
      category: "Desszert",
      time: "30 perc",
      difficulty: "Könnyű",
      image: "No-Image.png",
      desc: "Sütés nélküli krémes desszert ropogós kekszalappal és friss bogyós gyümölcsökkel.",
      instructions: "Törd össze a kekszet vajjal az alaphoz. A krémsajtot keverd ki cukorral és tejszínnel, simítsd rá, majd hűtsd 4 órát."
    },
    {
      id: 3,
      title: "Vöröslencse Krémleves",
      category: "Leves",
      time: "25 perc",
      difficulty: "Nagyon könnyű",
      image: "No-Image.png",
      desc: "Melengető, fűszeres leves kókusztejjel és friss chilivel a hideg napokra.",
      instructions: "Párolj hagymát, add hozzá a lencsét és a fűszereket. Öntsd fel alaplével, főzd puhára, majd pürésítsd botmixerrel."
    },
    {
      id: 4,
      title: "Görög Kedvenc (Gyros tál)",
      category: "Gyorsétel",
      time: "35 perc",
      difficulty: "Közepes",
      image: "No-Image.png",
      desc: "Fűszeres húsfalatok friss salátával, sült krumplival és házi tzatziki mártással.",
      instructions: "Pácold be a húst oregánóval és fokhagymával. Süsd ki serpenyőben, és tálald friss uborkás-joghurtos öntettel."
    }
    ]

    // komponens mount
    const wrapper = mount(RecipesView, {
      global: {
        plugins: [pinia] // a mount-olt komponens is használja a Pinia store-t
      }
    })

    // ellenőrizzük a főcímet
    expect(wrapper.find('h1').text()).toBe('Receptek')

    // ellenőrizzük a recept címeket
    const titles = wrapper.findAll('.card-title').map(x => x.text())
    expect(titles).toEqual(['Mézes-Mustáros Sült Csirke', 'Erdei Gyümölcsös Sajttorta', 'Vöröslencse Krémleves', 'Görög Kedvenc (Gyros tál)'])
  })
})