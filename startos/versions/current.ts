import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.3:1',
  releaseNotes: {
    en_US:
      'Bazarr now updates Allowed Hosts when its StartOS addresses change. This briefly restarts Bazarr. Extra exact hostnames are preserved. Wildcards and domain suffixes are removed.',
    es_ES:
      'Bazarr actualiza Allowed Hosts cuando cambian sus direcciones en StartOS. Esto reinicia Bazarr brevemente. Se conservan los nombres de host exactos adicionales y se eliminan los comodines y sufijos de dominio.',
    de_DE:
      'Bazarr aktualisiert Allowed Hosts, wenn sich die StartOS-Adressen ändern. Dabei startet Bazarr kurz neu. Zusätzliche exakte Hostnamen bleiben erhalten. Platzhalter und Domänensuffixe werden entfernt.',
    pl_PL:
      'Bazarr aktualizuje listę Allowed Hosts po zmianie adresów w StartOS i na krótko uruchamia się ponownie. Zachowuje dodatkowe pełne nazwy hostów i usuwa symbole wieloznaczne oraz sufiksy domen.',
    fr_FR:
      'Bazarr met à jour Allowed Hosts lorsque ses adresses StartOS changent et redémarre brièvement. Les noms d’hôte exacts ajoutés sont conservés. Les caractères génériques et les suffixes de domaine sont supprimés.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
