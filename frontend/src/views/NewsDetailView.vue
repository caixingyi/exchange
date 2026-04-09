<template>
  <section class="space-y-6">
    <article class="shell-card px-7 py-8 sm:px-9">
      <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p class="section-kicker">Reading Mode</p>
          <h1 class="section-title mt-3">文章详情</h1>
        </div>
        <div class="flex flex-wrap gap-3">
          <span class="status-pill">{{ authStore.isAuthenticated ? '已授权' : '未登录' }}</span>
          <span class="status-pill">点赞 {{ likes }}</span>
        </div>
      </div>
    </article>

    <article v-if="!authStore.isAuthenticated" class="shell-card px-7 py-10 text-center sm:px-9">
      <h2 class="section-title">这篇文章需要登录后阅读。</h2>
      <p class="muted-copy mx-auto mt-4 max-w-xl">
        当前文章接口受鉴权保护。登录后再回来，这里会展示正文排版和点赞操作区。
      </p>
    </article>

    <article v-else-if="errorMessage" class="shell-card px-7 py-8 text-rose-700 sm:px-9">
      {{ errorMessage }}
    </article>

    <div v-else-if="article" class="grid gap-6 lg:grid-cols-[0.82fr_0.18fr]">
      <article class="shell-card px-7 py-8 sm:px-10">
        <p class="section-kicker">Article #{{ article.ID }}</p>
        <h2 class="section-title mt-4 text-[2.5rem]">{{ article.Title }}</h2>
        <div class="mt-8 space-y-6 text-base leading-8 text-slate-700">
          <p v-for="(paragraph, index) in articleParagraphs" :key="`${index}-${paragraph.slice(0, 12)}`">
            {{ paragraph }}
          </p>
        </div>
      </article>

      <aside class="space-y-6">
        <article class="shell-card px-5 py-6">
          <p class="section-kicker">Interaction</p>
          <p class="mt-4 text-4xl font-semibold text-slate-900">{{ likes }}</p>
          <p class="mt-2 text-sm leading-6 text-slate-600">当前 Redis 点赞计数会在这里实时刷新。</p>
          <button class="primary-button mt-6 w-full" :disabled="isLiking" @click="likeArticle">
            {{ isLiking ? '提交中...' : '点赞这篇文章' }}
          </button>
        </article>

        <article class="shell-card px-5 py-6">
          <p class="section-kicker">Reading Tip</p>
          <p class="mt-4 text-sm leading-7 text-slate-600">
            详情页现在采用正文 + 侧边操作栏的结构，交互不会再把阅读区域挤成一块小卡片。
          </p>
        </article>
      </aside>
    </div>

    <article v-else class="shell-card h-80 animate-pulse"></article>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import axios from '../axios';
import { useAuthStore } from '../store/auth';
import type { Article, Like } from '../types/Article';

const article = ref<Article | null>(null);
const likes = ref(0);
const errorMessage = ref('');
const isLiking = ref(false);
const route = useRoute();
const authStore = useAuthStore();

const articleId = computed(() => String(route.params.id ?? ''));

const articleParagraphs = computed(() => {
  const content = article.value?.Content ?? '';
  return content
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
});

const normalizeLikes = (payload: Like | { likes: number | string }) => {
  return Number(payload.likes ?? 0);
};

const fetchArticle = async () => {
  if (!authStore.isAuthenticated) {
    return;
  }

  try {
    const response = await axios.get<Article>(`/articles/${articleId.value}`);
    article.value = response.data;
  } catch (error) {
    console.error('Failed to load article:', error);
    errorMessage.value = '文章详情加载失败，请稍后重试。';
  }
};

const fetchLike = async () => {
  if (!authStore.isAuthenticated) {
    return;
  }

  try {
    const response = await axios.get<Like>(`/articles/${articleId.value}/like`);
    likes.value = normalizeLikes(response.data);
  } catch (error) {
    console.log('Error fetching likes:', error);
  }
};

const likeArticle = async () => {
  isLiking.value = true;

  try {
    await axios.post(`/articles/${articleId.value}/like`);
    await fetchLike();
    ElMessage.success('点赞成功');
  } catch (error) {
    console.log('Error liking article:', error);
    ElMessage.error('点赞失败，请稍后重试。');
  } finally {
    isLiking.value = false;
  }
};

onMounted(async () => {
  await Promise.all([fetchArticle(), fetchLike()]);
});
</script>
