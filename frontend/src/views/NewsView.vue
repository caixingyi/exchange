<template>
  <section class="space-y-6">
    <article class="shell-card px-7 py-8 sm:px-9">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-2xl">
          <p class="section-kicker">Newsroom</p>
          <h1 class="section-title mt-3">资讯页不再只是默认卡片堆叠，而是一块更像杂志封面的新闻面板。</h1>
          <p class="muted-copy mt-4">
            登录后可读取文章列表并进入详情页阅读。这里保留了简洁的内容结构，但提升了信息层级和浏览节奏。
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <span class="status-pill">{{ authStore.isAuthenticated ? '已授权访问' : '需要登录' }}</span>
          <span class="status-pill">{{ loading ? '加载中' : `${articles.length} 篇文章` }}</span>
        </div>
      </div>
    </article>

    <article v-if="!authStore.isAuthenticated" class="shell-card px-7 py-10 text-center sm:px-10">
      <p class="section-kicker">Locked Content</p>
      <h2 class="section-title mt-4">先登录，再进入资讯与互动区域。</h2>
      <p class="muted-copy mx-auto mt-4 max-w-xl">
        当前后端的文章接口位于鉴权中间件之后。未登录时，这里会保持为受限提示，而不是给你一个空白列表。
      </p>
      <button class="primary-button mt-8" @click="router.push({ name: 'Login' })">
        前往登录
      </button>
    </article>

    <template v-else>
      <article v-if="featuredArticle" class="shell-card overflow-hidden px-7 py-8 sm:px-9">
        <div class="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p class="section-kicker">Featured Story</p>
            <h2 class="section-title mt-4 text-[2.3rem]">{{ featuredArticle.Title }}</h2>
            <p class="mt-5 max-w-2xl text-base leading-8 text-slate-600">
              {{ featuredArticle.Preview }}
            </p>
            <div class="mt-8 flex flex-wrap items-center gap-3">
              <button class="primary-button" @click="viewDetail(featuredArticle.ID)">
                阅读全文
              </button>
              <span class="status-pill">文章 #{{ featuredArticle.ID }}</span>
            </div>
          </div>
          <div class="rounded-[28px] bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 p-6 text-white">
            <p class="text-sm font-semibold uppercase tracking-[0.28em] text-white/70">Editorial Note</p>
            <p class="mt-5 text-lg leading-8 text-white/85">
              阅读面板强调“首篇重点 + 其余网格”，让第一篇文章承担主视觉，其余内容保持高密度浏览。
            </p>
          </div>
        </div>
      </article>

      <article v-if="errorMessage" class="shell-card px-7 py-6 text-rose-700 sm:px-9">
        {{ errorMessage }}
      </article>

      <div v-if="loading" class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <div
          v-for="placeholder in 3"
          :key="placeholder"
          class="shell-card h-64 animate-pulse bg-white/55"
        ></div>
      </div>

      <div v-else-if="secondaryArticles.length" class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="article in secondaryArticles"
          :key="article.ID"
          class="shell-card flex h-full flex-col px-6 py-6"
        >
          <div class="flex items-center justify-between gap-3">
            <span class="status-pill">Article #{{ article.ID }}</span>
            <span class="text-sm font-medium text-slate-400">Preview</span>
          </div>
          <h3 class="mt-6 text-2xl font-semibold leading-tight text-slate-900">
            {{ article.Title }}
          </h3>
          <p class="mt-4 flex-1 text-sm leading-7 text-slate-600">
            {{ article.Preview }}
          </p>
          <button class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-800" @click="viewDetail(article.ID)">
            进入详情
            <span aria-hidden="true">-></span>
          </button>
        </article>
      </div>

      <article v-else-if="!loading && !featuredArticle" class="shell-card px-7 py-8 text-center sm:px-9">
        <h2 class="section-title">暂无文章数据</h2>
        <p class="muted-copy mt-4">接口已接通，但当前列表为空。你可以先去后台新增文章，再回到这里查看效果。</p>
      </article>
    </template>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import axios from '../axios';
import { useAuthStore } from '../store/auth';
import type { Article } from '../types/Article';

const articles = ref<Article[]>([]);
const loading = ref(false);
const errorMessage = ref('');
const router = useRouter();
const authStore = useAuthStore();

const featuredArticle = computed(() => articles.value[0] ?? null);
const secondaryArticles = computed(() => articles.value.slice(1));

const fetchArticles = async () => {
  if (!authStore.isAuthenticated) {
    return;
  }

  loading.value = true;
  errorMessage.value = '';

  try {
    const response = await axios.get<Article[]>('/articles');
    articles.value = response.data;
  } catch (error) {
    console.error('Failed to load articles:', error);
    errorMessage.value = '文章列表加载失败，请稍后重试。';
  } finally {
    loading.value = false;
  }
};

const viewDetail = (id: string) => {
  if (!authStore.isAuthenticated) {
    ElMessage.error('请先登录后再查看');
    return;
  }
  router.push({ name: 'NewsDetail', params: { id } });
};

onMounted(fetchArticles);
</script>
