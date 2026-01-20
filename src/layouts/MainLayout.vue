<!-- src/layouts/MainLayout.vue -->
<template>
  <div class="min-h-screen flex">
    <!-- Sidebar -->
    <aside class="w-64 border-r">
      <div class="p-4 font-bold text-lg">Costly Admin</div>
    </aside>
    <div class="flex-1 flex flex-col">
      <header class="h-14 border-b bg-background flex items-center justify-between px-6">
        <span class="font-semibold">Dashboard</span>
        <Button variant="ghost" size="icon" @click="toggleTheme">
        <Sun v-if="theme === 'dark'" class="h-5 w-5" />
        <Moon v-else class="h-5 w-5" />
        </Button>
      </header>
      <main class="flex-1 p-6">
        <router-view/>
      </main>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useTheme } from '../composables/useTheme'
import { Moon, Sun } from 'lucide-vue-next'
import { Button } from '../components/ui/button'

const { theme, toggleTheme } = useTheme()
</script>