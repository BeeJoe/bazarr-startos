import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.6.3:0',
  releaseNotes: {
    en_US: `Bazarr 1.6.3 fixes a bug that could replace forced subtitles during upgrades. It also fixes security issues in sign-in, subtitle tools, backups and updates. Subs4Free and Subs4Series are no longer available.

[Full release notes](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)`,
    es_ES: `Bazarr 1.6.3 corrige un error que podía sustituir los subtítulos forzados al buscar versiones mejores. También corrige problemas de seguridad en el inicio de sesión, las herramientas de subtítulos, las copias de seguridad y las actualizaciones. Subs4Free y Subs4Series ya no están disponibles.

[Notas completas de la versión](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)`,
    de_DE: `Bazarr 1.6.3 behebt einen Fehler, durch den erzwungene Untertitel bei der Suche nach besseren Untertiteln ersetzt werden konnten. Außerdem wurden Sicherheitslücken bei der Anmeldung, den Untertitelwerkzeugen, den Sicherungen und den Updates geschlossen. Subs4Free und Subs4Series sind nicht mehr verfügbar.

[Vollständige Versionshinweise](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)`,
    pl_PL: `Bazarr 1.6.3 naprawia błąd, który mógł powodować zastępowanie wymuszonych napisów podczas wyszukiwania lepszych wersji. Usuwa też luki w zabezpieczeniach logowania, narzędzi do napisów, kopii zapasowych i aktualizacji. Serwisy Subs4Free i Subs4Series nie są już dostępne.

[Pełne informacje o wydaniu](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)`,
    fr_FR: `Bazarr 1.6.3 corrige un problème qui pouvait entraîner le remplacement des sous-titres forcés lors de la recherche de meilleures versions. Cette version corrige aussi des failles de sécurité liées à la connexion, aux outils de sous-titrage, aux sauvegardes et aux mises à jour. Subs4Free et Subs4Series ne sont plus disponibles.

[Notes de version complètes](https://github.com/morpheus65535/bazarr/releases/tag/v1.6.3)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
