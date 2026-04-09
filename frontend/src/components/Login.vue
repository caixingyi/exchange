<template>
  <section class="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
    <article class="shell-card overflow-hidden bg-gradient-to-br from-slate-900 via-teal-900 to-slate-800 px-7 py-9 text-white sm:px-9">
      <p class="section-kicker text-white/70">Member Access</p>
      <h1 class="section-title mt-4 text-[2.35rem] text-white">登录后再进入资讯与互动模块。</h1>
      <p class="mt-5 max-w-lg text-sm leading-7 text-white/78 sm:text-base">
        当前前端已经把文章列表和详情页都改成更完整的阅读界面，但后端接口仍然要求令牌，因此登录页需要足够清晰和可信。
      </p>

      <div class="mt-10 space-y-4">
        <div class="rounded-[22px] border border-white/12 bg-white/8 p-4">
          <p class="text-sm font-semibold">访问文章列表</p>
          <p class="mt-2 text-sm leading-6 text-white/70">登录后即可读取新闻流和文章详情。</p>
        </div>
        <div class="rounded-[22px] border border-white/12 bg-white/8 p-4">
          <p class="text-sm font-semibold">点赞互动</p>
          <p class="mt-2 text-sm leading-6 text-white/70">详情页侧栏会直接显示 Redis 点赞数。</p>
        </div>
      </div>
    </article>

    <article class="shell-card px-7 py-9 sm:px-9">
      <p class="section-kicker">Sign In</p>
      <h2 class="section-title mt-3">欢迎回来</h2>
      <p class="muted-copy mt-3">输入你的账号信息，继续进入汇率与资讯工作台。</p>

      <form class="mt-8 space-y-6" @submit.prevent="login">
        <label class="block">
          <span class="field-label">用户名</span>
          <input v-model.trim="form.username" class="field-input" placeholder="请输入用户名" />
        </label>

        <label class="block">
          <span class="field-label">密码</span>
          <input
            v-model="form.password"
            class="field-input"
            type="password"
            placeholder="请输入密码"
          />
        </label>

        <button class="primary-button w-full" :disabled="isSubmitting" type="submit">
          {{ isSubmitting ? '登录中...' : '登录' }}
        </button>
      </form>

      <p class="mt-6 text-sm text-slate-500">
        还没有账号？
        <RouterLink class="font-semibold text-teal-800" to="/register">
          立即注册
        </RouterLink>
      </p>
    </article>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { useAuthStore } from '../store/auth';

const form = ref({
  username: '',
  password: '',
});

const isSubmitting = ref(false);
const authStore = useAuthStore();
const router = useRouter();

const login = async () => {
  isSubmitting.value = true;

  try {
    await authStore.login(form.value.username, form.value.password);
    router.push({ name: 'News' });
  } catch {
    ElMessage.error('登录失败，请检查用户名和密码。');
  } finally {
    isSubmitting.value = false;
  }
};
</script>
  
