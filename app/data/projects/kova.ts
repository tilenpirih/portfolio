import type { ProjectData } from '~/types/main'

export default {
  title: 'Kova',
  description: `Kova is a lightweight self-hosted git forge - code, pull requests with review, issues on kanban boards and time tracking - run by one Node process, the git binary and a single SQLite file. No Redis, no Postgres, no search cluster: one container and one folder to back up. The name is Slovene: <i>kovati</i>, to forge.<br>
    GitLab needs gigabytes of RAM and a fleet of services; Gitea and Forgejo are light, but look and feel dated. Kova aims to be as light as Gitea, with a UI you don't mind spending the whole day in. The goal is under 150 MB of RAM idle, and the Docker image caps the heap at 96 MB. On top of that sit Material 3 through Vuetify 4, a virtualized file tree that loads a 4,000-file repository in about 25 ms, a real split and unified diff viewer, a ⌘K palette that jumps to any file, branch or page, and layouts of its own on a phone.<br>
    Git stays the source of truth. Repositories are ordinary bare repos in a folder, so they still clone with Kova stopped, and SQLite only holds what git doesn't know - people, permissions, issues and reviews. Merges, squashes and rebases run without a worktree, and a branch only moves if nobody pushed in the meantime. Kova speaks GitHub's shapes - its URLs, webhook JSON and commit status API - and runs GitHub Actions workflows on Gitea's and Forgejo's runners, so the CI and chat integrations you already have keep working. It also serves an MCP endpoint, so Claude Code, Cursor and the like can read and work on issues and pull requests with your access.<br>
    It is open source under AGPL-3.0 and ships as a single Docker image for amd64 and arm64. Below is the one-minute trailer; <a href="https://www.youtube.com/watch?v=kHLaSI3CBms" target="_blank" rel="noopener">the full tour</a> walks through every feature in sixteen minutes.`,
  shortText: 'Lightweight self-hosted git forge with code review, kanban boards and time tracking.',
  githubUrl: 'https://github.com/tilenpirih/kova',
  videoId: 'OSsD8jh6QMY',
  image: '/img/kova.webp',
  technologies: [
    { icon: '/img/technologies/nuxt.svg', link: 'https://nuxt.com/' },
    { icon: '/img/technologies/vuetify.svg', link: 'https://vuetifyjs.com/' },
    { icon: '/img/technologies/unocss.svg', link: 'https://unocss.dev/' },
    { icon: '/img/technologies/pinia.svg', link: 'https://pinia.vuejs.org/' },
    { icon: '/img/technologies/ts.svg', link: 'https://www.typescriptlang.org/' },
    { icon: '/img/technologies/nodejs.svg', link: 'https://nodejs.org/' },
    { icon: '/img/technologies/sqlite.svg', link: 'https://www.sqlite.org/' },
    { icon: '/img/technologies/git.svg', link: 'https://git-scm.com/' },
    { icon: '/img/technologies/docker.svg', link: 'https://www.docker.com/' },
  ],
  seo: {
    title: 'Project Kova',
    description: 'Kova is a lightweight self-hosted git forge built with Nuxt 4 and Vuetify 4: code browsing, pull requests with review, kanban boards and time tracking, run by one Node process, the git binary and one SQLite file. Open source under AGPL-3.0.',
    ogTitle: 'Project Kova',
    ogImage: '/img/kova.webp',
    ogUrl: '/project/kova',
  },
} satisfies ProjectData
