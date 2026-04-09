/* __placeholder__ */
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import axios from '../axios';
import { useAuthStore } from '../store/auth';
const { defineProps, defineSlots, defineEmits, defineExpose, defineModel, defineOptions, withDefaults, } = await import('vue');
const article = ref(null);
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
const normalizeLikes = (payload) => {
    return Number(payload.likes ?? 0);
};
const fetchArticle = async () => {
    if (!authStore.isAuthenticated) {
        return;
    }
    try {
        const response = await axios.get(`/articles/${articleId.value}`);
        article.value = response.data;
    }
    catch (error) {
        console.error('Failed to load article:', error);
        errorMessage.value = '文章详情加载失败，请稍后重试。';
    }
};
const fetchLike = async () => {
    if (!authStore.isAuthenticated) {
        return;
    }
    try {
        const response = await axios.get(`/articles/${articleId.value}/like`);
        likes.value = normalizeLikes(response.data);
    }
    catch (error) {
        console.log('Error fetching likes:', error);
    }
};
const likeArticle = async () => {
    isLiking.value = true;
    try {
        await axios.post(`/articles/${articleId.value}/like`);
        await fetchLike();
        ElMessage.success('点赞成功');
    }
    catch (error) {
        console.log('Error liking article:', error);
        ElMessage.error('点赞失败，请稍后重试。');
    }
    finally {
        isLiking.value = false;
    }
};
onMounted(async () => {
    await Promise.all([fetchArticle(), fetchLike()]);
});
const __VLS_fnComponent = (await import('vue')).defineComponent({});
let __VLS_functionalComponentProps;
let __VLS_modelEmitsType;
function __VLS_template() {
    let __VLS_ctx;
    /* Components */
    let __VLS_otherComponents;
    let __VLS_own;
    let __VLS_localComponents;
    let __VLS_components;
    let __VLS_styleScopedClasses;
    let __VLS_resolvedLocalAndGlobalComponents;
    __VLS_elementAsFunction(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({ ...{ class: ("space-y-6") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card px-7 py-8 sm:px-9") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({ ...{ class: ("section-title mt-3") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("flex flex-wrap gap-3") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("status-pill") }, });
    (__VLS_ctx.authStore.isAuthenticated ? '已授权' : '未登录');
    // @ts-ignore
    [authStore,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("status-pill") }, });
    (__VLS_ctx.likes);
    // @ts-ignore
    [likes,];
    if (!__VLS_ctx.authStore.isAuthenticated) {
        __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card px-7 py-10 text-center sm:px-9") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({ ...{ class: ("section-title") }, });
        // @ts-ignore
        [authStore,];
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("muted-copy mx-auto mt-4 max-w-xl") }, });
    }
    else if (__VLS_ctx.errorMessage) {
        __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card px-7 py-8 text-rose-700 sm:px-9") }, });
        (__VLS_ctx.errorMessage);
        // @ts-ignore
        [errorMessage, errorMessage,];
    }
    else if (__VLS_ctx.article) {
        __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("grid gap-6 lg:grid-cols-[0.82fr_0.18fr]") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card px-7 py-8 sm:px-10") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
        (__VLS_ctx.article.ID);
        // @ts-ignore
        [article, article,];
        __VLS_elementAsFunction(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({ ...{ class: ("section-title mt-4 text-[2.5rem]") }, });
        (__VLS_ctx.article.Title);
        // @ts-ignore
        [article,];
        __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mt-8 space-y-6 text-base leading-8 text-slate-700") }, });
        for (const [paragraph, index] of __VLS_getVForSourceType((__VLS_ctx.articleParagraphs))) {
            __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ key: ((`${index}-${paragraph.slice(0, 12)}`)), });
            (paragraph);
            // @ts-ignore
            [articleParagraphs,];
        }
        __VLS_elementAsFunction(__VLS_intrinsicElements.aside, __VLS_intrinsicElements.aside)({ ...{ class: ("space-y-6") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card px-5 py-6") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-4 text-4xl font-semibold text-slate-900") }, });
        (__VLS_ctx.likes);
        // @ts-ignore
        [likes,];
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-2 text-sm leading-6 text-slate-600") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (__VLS_ctx.likeArticle) }, ...{ class: ("primary-button mt-6 w-full") }, disabled: ((__VLS_ctx.isLiking)), });
        (__VLS_ctx.isLiking ? '提交中...' : '点赞这篇文章');
        // @ts-ignore
        [likeArticle, isLiking, isLiking,];
        __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card px-5 py-6") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-4 text-sm leading-7 text-slate-600") }, });
    }
    else {
        __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card h-80 animate-pulse") }, });
    }
    if (typeof __VLS_styleScopedClasses === 'object' && !Array.isArray(__VLS_styleScopedClasses)) {
        __VLS_styleScopedClasses['space-y-6'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-8'];
        __VLS_styleScopedClasses['sm:px-9'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['flex-col'];
        __VLS_styleScopedClasses['gap-4'];
        __VLS_styleScopedClasses['lg:flex-row'];
        __VLS_styleScopedClasses['lg:items-center'];
        __VLS_styleScopedClasses['lg:justify-between'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['section-title'];
        __VLS_styleScopedClasses['mt-3'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['flex-wrap'];
        __VLS_styleScopedClasses['gap-3'];
        __VLS_styleScopedClasses['status-pill'];
        __VLS_styleScopedClasses['status-pill'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-10'];
        __VLS_styleScopedClasses['text-center'];
        __VLS_styleScopedClasses['sm:px-9'];
        __VLS_styleScopedClasses['section-title'];
        __VLS_styleScopedClasses['muted-copy'];
        __VLS_styleScopedClasses['mx-auto'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['max-w-xl'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-8'];
        __VLS_styleScopedClasses['text-rose-700'];
        __VLS_styleScopedClasses['sm:px-9'];
        __VLS_styleScopedClasses['grid'];
        __VLS_styleScopedClasses['gap-6'];
        __VLS_styleScopedClasses['lg:grid-cols-[0.82fr_0.18fr]'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-8'];
        __VLS_styleScopedClasses['sm:px-10'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['section-title'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['text-[2.5rem]'];
        __VLS_styleScopedClasses['mt-8'];
        __VLS_styleScopedClasses['space-y-6'];
        __VLS_styleScopedClasses['text-base'];
        __VLS_styleScopedClasses['leading-8'];
        __VLS_styleScopedClasses['text-slate-700'];
        __VLS_styleScopedClasses['space-y-6'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-5'];
        __VLS_styleScopedClasses['py-6'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['text-4xl'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-slate-900'];
        __VLS_styleScopedClasses['mt-2'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['leading-6'];
        __VLS_styleScopedClasses['text-slate-600'];
        __VLS_styleScopedClasses['primary-button'];
        __VLS_styleScopedClasses['mt-6'];
        __VLS_styleScopedClasses['w-full'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-5'];
        __VLS_styleScopedClasses['py-6'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['leading-7'];
        __VLS_styleScopedClasses['text-slate-600'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['h-80'];
        __VLS_styleScopedClasses['animate-pulse'];
    }
    var __VLS_slots;
    return __VLS_slots;
    const __VLS_componentsOption = {};
    let __VLS_name;
    const __VLS_internalComponent = (await import('vue')).defineComponent({
        setup() {
            return {
                article: article,
                likes: likes,
                errorMessage: errorMessage,
                isLiking: isLiking,
                authStore: authStore,
                articleParagraphs: articleParagraphs,
                likeArticle: likeArticle,
            };
        },
    });
}
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
;
