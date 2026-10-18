<script setup lang="ts">
import { mdiAccountGroup, mdiOpenInNew, mdiServerNetwork } from '@mdi/js'

const team = [
  {
    icon: mdiAccountGroup,
    name: 'ManageSports (Onixweb)',
    role: 'Partner development team',
    text: 'A long-term partner team. Together we have built CMS systems, registration platforms and websites for KZS, OZS, OKS and ParaVolley Europe, and we team up when a project needs more developers.',
    link: 'https://www.managesports.eu/',
  },
  {
    icon: mdiServerNetwork,
    name: 'Timotej',
    role: 'Servers & DevOps',
    text: 'Takes care of servers, deployments and infrastructure on my projects, so hosting, uptime and backups are handled by a dedicated specialist.',
  },
]
</script>

<template>
  <div class="bg-background">
    <v-container class="py-12 text-center flex justify-center">
      <div>
        <animate-in as="h2" preset="fade-down" class="text-h3 text-primary pb-4">
          About
        </animate-in>
        <div style="max-width: 1200px;">
          <animate-in preset="fade-down">
            My name is Tilen Pirih, and I'm a full-stack developer from Slovenia. Over the years, I've had the opportunity to work on a wide variety of projects for different clients, from smaller applications to larger and more complex systems.
            <br>
            Working across such diverse projects has given me experience adapting to different requirements, codebases, teams, and ways of working. It has also allowed me to grow beyond simply implementing features, taking on responsibilities such as technical decision-making, architecture, problem solving, and improving existing systems.
            <br>
            As a self-employed developer, I've worked with both local and international clients and have often been involved throughout the development process, from understanding requirements and planning solutions to implementation and delivery.
            <br>
            I enjoy challenging projects, learning new things along the way, and finding practical solutions to complex problems. I'm always interested in opportunities where I can contribute my experience while continuing to grow as a developer.
          </animate-in>
          <animate-in preset="fade-up" class="mt-3">
            <v-btn
              variant="outlined"
              class="rounded-full"
              href="/resume_Tilen_Pirih.pdf"
              target="_blank"
              rel="noopener"
              aria-label="See my resume (opens a PDF in a new tab)"
            >
              See my resume
              <v-icon :icon="mdiOpenInNew" size="large" class="ml-2" aria-hidden="true" />
            </v-btn>
          </animate-in>

          <animate-in as="h3" preset="fade-down" class="text-h4 text-primary mt-12 pb-2">
            Team & partners
          </animate-in>
          <animate-in preset="fade-down" class="pb-6">
            Larger projects are not a problem. I work with a partner development team and a DevOps engineer, so a project can grow beyond one developer while you keep a single point of contact.
          </animate-in>
          <v-row>
            <v-col v-for="(member, index) in team" :key="member.name" cols="12" md="6">
              <animate-in preset="flip-up" :delay="index * 0.07" class="h-full">
                <v-card class="rounded-lg h-full text-left">
                  <v-card-item :prepend-icon="member.icon">
                    <v-card-title tag="h4" class="text-h5 text-primary">
                      {{ member.name }}
                    </v-card-title>
                    <v-card-subtitle>{{ member.role }}</v-card-subtitle>
                  </v-card-item>
                  <v-card-text>{{ member.text }}</v-card-text>
                  <v-card-actions v-if="member.link">
                    <v-btn
                      :href="member.link"
                      target="_blank"
                      rel="noopener"
                      variant="text"
                      :append-icon="mdiOpenInNew"
                      :aria-label="`${member.name} website (opens in a new tab)`"
                    >
                      Website
                    </v-btn>
                  </v-card-actions>
                </v-card>
              </animate-in>
            </v-col>
          </v-row>
        </div>
      </div>
    </v-container>
  </div>
</template>