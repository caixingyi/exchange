<template>
  <section class="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
    <div class="shell-card relative overflow-hidden px-7 py-8 sm:px-10 sm:py-12">
      <div class="absolute inset-y-0 right-0 hidden w-1/3 bg-[radial-gradient(circle_at_top,_rgba(15,118,110,0.16),_transparent_68%)] lg:block"></div>
      <div class="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-center">
        <div class="max-w-2xl lg:-translate-y-8">
          <p class="section-kicker">Capybara Desk</p>
          <h1 class="mt-4 text-lg font-semibold leading-[1.35] text-slate-900">
            卡皮巴拉兑换，把
            <span class="text-teal-700">汇率计算</span>
            和
            <span class="text-amber-700">资讯阅读</span>
            放进一个更顺手的前台。
          </h1>
          <p class="muted-copy mt-6 max-w-xl">
            这不是一个只会堆表单的后台页面。它更像一块轻量工作台，让你在查汇率、读新闻和管理账号之间快速切换。
          </p>

          <div class="mt-8 flex flex-wrap gap-3">
            <button class="primary-button" @click="router.push({ name: 'CurrencyExchange' })">
              立即兑换
            </button>
            <button class="secondary-button" @click="router.push({ name: 'News' })">
              浏览资讯
            </button>
          </div>
        </div>

        <article class="relative overflow-hidden rounded-[32px] border border-white/70 bg-[linear-gradient(160deg,rgba(118,74,45,0.96),rgba(163,105,61,0.92)_58%,rgba(231,154,47,0.92))] p-6 text-white shadow-[0_24px_70px_-36px_rgba(120,53,15,0.75)]">
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.2),_transparent_56%)]"></div>
          <div class="relative">
            <p class="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-white/70">Capybara Mode</p>
            <CapybaraMark class="mx-auto mt-5 h-40 w-40 sm:h-44 sm:w-44" />
            <p class="mt-5 text-lg font-semibold">更暖一点，也更松弛一点。</p>
            <p class="mt-2 text-sm leading-6 text-white/80">
              既然品牌已经切成卡皮巴拉，首页主视觉也一起换成暖棕色系，整体更稳，更像一个能久看和久用的工作台。
            </p>
            <div class="mt-5 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/10 px-4 py-3">
              <span class="text-xs uppercase tracking-[0.26em] text-white/60">Mascot</span>
              <span class="whitespace-nowrap text-sm font-semibold text-white/92">卡皮巴拉在线</span>
            </div>
          </div>
        </article>
      </div>
    </div>

    <div class="grid gap-6">
      <article class="shell-card px-7 py-7">
        <p class="section-kicker">Current Mode</p>
        <template v-if="authStore.isAuthenticated">
          <h2 class="section-title mt-3 text-[2rem]">欢迎回来，你已登录。</h2>
          <p class="muted-copy mt-4">
            当前可以直接使用站内功能，欢迎继续查看资讯内容或使用汇率兑换。
          </p>
          <button
            class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-800"
            @click="router.push({ name: 'News' })"
          >
            开始使用
            <span aria-hidden="true">-></span>
          </button>
        </template>
        <template v-else>
          <h2 class="section-title mt-3 text-[2rem]">当前未登录。</h2>
          <p class="muted-copy mt-4">
            请先注册或登录账号，登录后即可进入资讯和互动功能。
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <button
              class="inline-flex items-center gap-2 text-sm font-semibold text-teal-800"
              @click="router.push({ name: 'Login' })"
            >
              前往登录
              <span aria-hidden="true">-></span>
            </button>
            <button
              class="inline-flex items-center gap-2 text-sm font-semibold text-amber-800"
              @click="router.push({ name: 'Register' })"
            >
              前往注册
              <span aria-hidden="true">-></span>
            </button>
          </div>
        </template>
      </article>

      <article class="shell-card px-7 py-7">
        <p class="section-kicker">Workflow</p>
        <div class="mt-5 space-y-4">
          <div
            v-for="step in steps"
            :key="step.title"
            class="flex items-start gap-4 rounded-[22px] border border-slate-200/80 bg-white/70 p-4"
          >
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold text-white">
              {{ step.index }}
            </div>
            <div>
              <p class="text-base font-semibold text-slate-900">{{ step.title }}</p>
              <p class="mt-1 text-sm leading-6 text-slate-600">{{ step.copy }}</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import CapybaraMark from '../components/CapybaraMark.vue';
import { useAuthStore } from '../store/auth';

const router = useRouter();
const authStore = useAuthStore();

const steps = [
  { index: '01', title: '进入汇率页', copy: '快速查看币种组合并直接换算，避免来回切页面。' },
  { index: '02', title: '阅读资讯', copy: '登录后进入新闻流，列表和详情页都有更清晰的阅读层次。' },
  { index: '03', title: '进行互动', copy: '在文章详情页直接点赞，查看当前互动计数。' },
];
</script>
