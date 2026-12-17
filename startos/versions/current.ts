import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.3:1',
  releaseNotes: {
    en_US:
      'Set or reset the admin password in StartOS. Existing passwords still work. Bazarr connects to Sonarr and Radarr and saves subtitles alongside your media. Subtitle upgrades now preserve forced subtitles. Changes to StartOS addresses briefly restart Bazarr to update Allowed Hosts. Extra exact hostnames are kept. Wildcards and domain suffixes are removed.\n\n[Release notes](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)',
    es_ES:
      'Establece o restablece la contraseña de admin en StartOS. La contraseña actual sigue funcionando. Bazarr se conecta a Sonarr y Radarr y guarda los subtítulos junto a los vídeos. Las mejoras de subtítulos conservan los subtítulos forzados. Si cambian las direcciones de StartOS, Bazarr se reinicia brevemente para actualizar Allowed Hosts. Se conservan los nombres de host exactos adicionales y se eliminan los comodines y sufijos de dominio.\n\n[Notas de la versión](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)',
    de_DE:
      'Lege das Passwort für admin in StartOS fest oder setze es zurück. Das bisherige Passwort bleibt gültig. Bazarr verbindet sich mit Sonarr und Radarr und speichert Untertitel neben den Videos. Beim Aktualisieren bleiben erzwungene Untertitel erhalten. Ändern sich die StartOS-Adressen, startet Bazarr zur Aktualisierung von Allowed Hosts kurz neu. Zusätzliche exakte Hostnamen bleiben erhalten. Platzhalter und Domänensuffixe werden entfernt.\n\n[Versionshinweise](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)',
    pl_PL:
      'Ustaw lub zresetuj hasło konta admin w StartOS. Dotychczasowe hasło nadal działa. Bazarr łączy się z Sonarr i Radarr i zapisuje napisy obok plików wideo. Aktualizacja napisów zachowuje napisy wymuszone. Po zmianie adresów StartOS Bazarr uruchamia się ponownie, aby zaktualizować Allowed Hosts. Zachowuje dodatkowe pełne nazwy hostów i usuwa symbole wieloznaczne oraz sufiksy domen.\n\n[Informacje o wydaniu](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)',
    fr_FR:
      'Définissez ou réinitialisez le mot de passe admin dans StartOS. Le mot de passe actuel reste valide. Bazarr se connecte à Sonarr et Radarr et enregistre les sous-titres à côté des vidéos. Les mises à niveau préservent les sous-titres forcés. Si les adresses StartOS changent, Bazarr redémarre brièvement pour actualiser Allowed Hosts. Les noms d’hôte exacts ajoutés sont conservés. Les caractères génériques et les suffixes de domaine sont supprimés.\n\n[Notes de version](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
