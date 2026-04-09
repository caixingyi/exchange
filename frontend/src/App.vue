<template>
  <div class="min-h-screen">
    <header class="sticky top-0 z-40 px-4 pb-4 pt-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <div class="shell-card flex flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between">
          <button class="flex items-center gap-3 text-left" @click="goTo('Home')">
            <CapybaraMark class="h-11 w-11 shrink-0 rounded-2xl shadow-lg shadow-amber-950/10" />
            <div>
              <p class="section-kicker">Capybara Exchange</p>
              <p class="text-lg font-semibold text-slate-900">卡皮巴拉兑换控制台</p>
            </div>
          </button>

          <nav class="hidden items-center gap-2 md:flex">
            <button
              v-for="item in navItems"
              :key="item.name"
              class="rounded-full px-4 py-2 text-sm font-semibold transition duration-200"
              :class="isActive(item.name)
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/15'
                : 'text-slate-600 hover:bg-white/80 hover:text-slate-900'"
              @click="goTo(item.name)"
            >
              {{ item.label }}
            </button>
          </nav>

          <div class="flex items-center gap-2">
            <template v-if="authStore.isAuthenticated">
              <span class="status-pill hidden sm:inline-flex">已登录</span>
              <button class="secondary-button" @click="logout">
                退出
              </button>
            </template>
            <template v-else>
              <button class="secondary-button" @click="goTo('Login')">
                登录
              </button>
              <button class="primary-button" @click="goTo('Register')">
                注册
              </button>
            </template>
          </div>
        </div>

        <nav class="mt-3 flex gap-2 overflow-x-auto md:hidden">
          <button
            v-for="item in navItems"
            :key="item.name"
            class="rounded-full px-4 py-2 text-sm font-semibold transition duration-200"
            :class="isActive(item.name)
              ? 'bg-slate-900 text-white'
              : 'shell-card text-slate-700'"
            @click="goTo(item.name)"
          >
            {{ item.label }}
          </button>
        </nav>
      </div>
    </header>

    <main class="px-4 pb-14 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import CapybaraMark from './components/CapybaraMark.vue';
import { useAuthStore } from './store/auth';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const navItems = [
  { name: 'Home', label: '首页' },
  { name: 'CurrencyExchange', label: '汇率兑换' },
  { name: 'News', label: '资讯中心' },
];

const activeRoute = computed(() => route.name?.toString() ?? 'Home');

const isActive = (name: string) => activeRoute.value === name;

const goTo = (name: string) => {
  router.push({ name });
};

const logout = () => {
  authStore.logout();
  router.push({ name: 'Home' });
};
</script>
