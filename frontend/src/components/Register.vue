<template>
  <section class="grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
    <article class="shell-card px-7 py-9 sm:px-9">
      <p class="section-kicker">Create Account</p>
      <h1 class="section-title mt-3">创建一个新账号，打开资讯与交互权限。</h1>
      <p class="muted-copy mt-4">
        注册流程保持轻量，只保留最基础的用户名和密码输入。完成后会直接进入资讯页。
      </p>

      <form class="mt-8 space-y-6" @submit.prevent="register">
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
          {{ isSubmitting ? '注册中...' : '注册' }}
        </button>
      </form>

      <p class="mt-6 text-sm text-slate-500">
        已有账号？
        <RouterLink class="font-semibold text-teal-800" to="/login">
          返回登录
        </RouterLink>
      </p>
    </article>

    <article class="shell-card overflow-hidden bg-[linear-gradient(145deg,rgba(217,119,6,0.92),rgba(15,118,110,0.86))] px-7 py-9 text-white sm:px-9">
      <p class="section-kicker text-white/70">Why Register</p>
      <h2 class="section-title mt-4 text-[2.2rem] text-white">不是为了“先注册再说”，而是为了把权限边界讲清楚。</h2>
      <div class="mt-8 space-y-4">
        <div class="rounded-[22px] border border-white/16 bg-white/12 p-4">
          <p class="text-sm font-semibold">文章接口受保护</p>
          <p class="mt-2 text-sm leading-6 text-white/80">未登录状态下，新闻列表和详情页都会被后端拒绝。</p>
        </div>
        <div class="rounded-[22px] border border-white/16 bg-white/12 p-4">
          <p class="text-sm font-semibold">点赞也依赖凭证</p>
          <p class="mt-2 text-sm leading-6 text-white/80">注册后即可直接进入文章详情，体验点赞计数更新。</p>
        </div>
      </div>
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

const register = async () => {
  isSubmitting.value = true;

  try {
    await authStore.register(form.value.username, form.value.password);
    router.push({ name: 'News' });
  } catch {
    ElMessage.error('注册失败，请重试。');
  } finally {
    isSubmitting.value = false;
  }
};
</script>
  
