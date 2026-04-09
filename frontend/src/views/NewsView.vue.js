/* __placeholder__ */
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import axios from '../axios';
import { useAuthStore } from '../store/auth';
const { defineProps, defineSlots, defineEmits, defineExpose, defineModel, defineOptions, withDefaults, } = await import('vue');
const articles = ref([]);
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
        const response = await axios.get('/articles');
        articles.value = response.data;
    }
    catch (error) {
        console.error('Failed to load articles:', error);
        errorMessage.value = '文章列表加载失败，请稍后重试。';
    }
    finally {
        loading.value = false;
    }
};
const viewDetail = (id) => {
    if (!authStore.isAuthenticated) {
        ElMessage.error('请先登录后再查看');
        return;
    }
    router.push({ name: 'NewsDetail', params: { id } });
};
onMounted(fetchArticles);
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
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("max-w-2xl") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({ ...{ class: ("section-title mt-3") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("muted-copy mt-4") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("flex flex-wrap gap-3") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("status-pill") }, });
    (__VLS_ctx.authStore.isAuthenticated ? '已授权访问' : '需要登录');
    // @ts-ignore
    [authStore,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("status-pill") }, });
    (__VLS_ctx.loading ? '加载中' : `${__VLS_ctx.articles.length} 篇文章`);
    // @ts-ignore
    [loading, articles,];
    if (!__VLS_ctx.authStore.isAuthenticated) {
        __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card px-7 py-10 text-center sm:px-10") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
        // @ts-ignore
        [authStore,];
        __VLS_elementAsFunction(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({ ...{ class: ("section-title mt-4") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("muted-copy mx-auto mt-4 max-w-xl") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (...[$event]) => {
                    if (!((!__VLS_ctx.authStore.isAuthenticated)))
                        return;
                    __VLS_ctx.router.push({ name: 'Login' });
                    // @ts-ignore
                    [router,];
                } }, ...{ class: ("primary-button mt-8") }, });
    }
    else {
        if (__VLS_ctx.featuredArticle) {
            __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card overflow-hidden px-7 py-8 sm:px-9") }, });
            __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("grid gap-6 lg:grid-cols-[1.2fr_0.8fr]") }, });
            __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
            __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
            // @ts-ignore
            [featuredArticle,];
            __VLS_elementAsFunction(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({ ...{ class: ("section-title mt-4 text-[2.3rem]") }, });
            (__VLS_ctx.featuredArticle.Title);
            // @ts-ignore
            [featuredArticle,];
            __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-5 max-w-2xl text-base leading-8 text-slate-600") }, });
            (__VLS_ctx.featuredArticle.Preview);
            // @ts-ignore
            [featuredArticle,];
            __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mt-8 flex flex-wrap items-center gap-3") }, });
            __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (...[$event]) => {
                        if (!(!((!__VLS_ctx.authStore.isAuthenticated))))
                            return;
                        if (!((__VLS_ctx.featuredArticle)))
                            return;
                        __VLS_ctx.viewDetail(__VLS_ctx.featuredArticle.ID);
                        // @ts-ignore
                        [featuredArticle, viewDetail,];
                    } }, ...{ class: ("primary-button") }, });
            __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("status-pill") }, });
            (__VLS_ctx.featuredArticle.ID);
            // @ts-ignore
            [featuredArticle,];
            __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("rounded-[28px] bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 p-6 text-white") }, });
            __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("text-sm font-semibold uppercase tracking-[0.28em] text-white/70") }, });
            __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-5 text-lg leading-8 text-white/85") }, });
        }
        if (__VLS_ctx.errorMessage) {
            __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card px-7 py-6 text-rose-700 sm:px-9") }, });
            (__VLS_ctx.errorMessage);
            // @ts-ignore
            [errorMessage, errorMessage,];
        }
        if (__VLS_ctx.loading) {
            __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("grid gap-5 md:grid-cols-2 xl:grid-cols-3") }, });
            for (const [placeholder] of __VLS_getVForSourceType((3))) {
                __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ key: ((placeholder)), ...{ class: ("shell-card h-64 animate-pulse bg-white/55") }, });
                // @ts-ignore
                [loading,];
            }
        }
        else if (__VLS_ctx.secondaryArticles.length) {
            __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("grid gap-5 md:grid-cols-2 xl:grid-cols-3") }, });
            for (const [article] of __VLS_getVForSourceType((__VLS_ctx.secondaryArticles))) {
                __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ key: ((article.ID)), ...{ class: ("shell-card flex h-full flex-col px-6 py-6") }, });
                __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("flex items-center justify-between gap-3") }, });
                __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("status-pill") }, });
                (article.ID);
                // @ts-ignore
                [secondaryArticles, secondaryArticles,];
                __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("text-sm font-medium text-slate-400") }, });
                __VLS_elementAsFunction(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({ ...{ class: ("mt-6 text-2xl font-semibold leading-tight text-slate-900") }, });
                (article.Title);
                __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-4 flex-1 text-sm leading-7 text-slate-600") }, });
                (article.Preview);
                __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (...[$event]) => {
                            if (!(!((!__VLS_ctx.authStore.isAuthenticated))))
                                return;
                            if (!(!((__VLS_ctx.loading))))
                                return;
                            if (!((__VLS_ctx.secondaryArticles.length)))
                                return;
                            __VLS_ctx.viewDetail(article.ID);
                            // @ts-ignore
                            [viewDetail,];
                        } }, ...{ class: ("mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-800") }, });
                __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ "aria-hidden": ("true"), });
            }
        }
        else if (!__VLS_ctx.loading && !__VLS_ctx.featuredArticle) {
            __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card px-7 py-8 text-center sm:px-9") }, });
            __VLS_elementAsFunction(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({ ...{ class: ("section-title") }, });
            // @ts-ignore
            [loading, featuredArticle,];
            __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("muted-copy mt-4") }, });
        }
    }
    if (typeof __VLS_styleScopedClasses === 'object' && !Array.isArray(__VLS_styleScopedClasses)) {
        __VLS_styleScopedClasses['space-y-6'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-8'];
        __VLS_styleScopedClasses['sm:px-9'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['flex-col'];
        __VLS_styleScopedClasses['gap-6'];
        __VLS_styleScopedClasses['lg:flex-row'];
        __VLS_styleScopedClasses['lg:items-end'];
        __VLS_styleScopedClasses['lg:justify-between'];
        __VLS_styleScopedClasses['max-w-2xl'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['section-title'];
        __VLS_styleScopedClasses['mt-3'];
        __VLS_styleScopedClasses['muted-copy'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['flex-wrap'];
        __VLS_styleScopedClasses['gap-3'];
        __VLS_styleScopedClasses['status-pill'];
        __VLS_styleScopedClasses['status-pill'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-10'];
        __VLS_styleScopedClasses['text-center'];
        __VLS_styleScopedClasses['sm:px-10'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['section-title'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['muted-copy'];
        __VLS_styleScopedClasses['mx-auto'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['max-w-xl'];
        __VLS_styleScopedClasses['primary-button'];
        __VLS_styleScopedClasses['mt-8'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['overflow-hidden'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-8'];
        __VLS_styleScopedClasses['sm:px-9'];
        __VLS_styleScopedClasses['grid'];
        __VLS_styleScopedClasses['gap-6'];
        __VLS_styleScopedClasses['lg:grid-cols-[1.2fr_0.8fr]'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['section-title'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['text-[2.3rem]'];
        __VLS_styleScopedClasses['mt-5'];
        __VLS_styleScopedClasses['max-w-2xl'];
        __VLS_styleScopedClasses['text-base'];
        __VLS_styleScopedClasses['leading-8'];
        __VLS_styleScopedClasses['text-slate-600'];
        __VLS_styleScopedClasses['mt-8'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['flex-wrap'];
        __VLS_styleScopedClasses['items-center'];
        __VLS_styleScopedClasses['gap-3'];
        __VLS_styleScopedClasses['primary-button'];
        __VLS_styleScopedClasses['status-pill'];
        __VLS_styleScopedClasses['rounded-[28px]'];
        __VLS_styleScopedClasses['bg-gradient-to-br'];
        __VLS_styleScopedClasses['from-slate-900'];
        __VLS_styleScopedClasses['via-slate-800'];
        __VLS_styleScopedClasses['to-teal-900'];
        __VLS_styleScopedClasses['p-6'];
        __VLS_styleScopedClasses['text-white'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['uppercase'];
        __VLS_styleScopedClasses['tracking-[0.28em]'];
        __VLS_styleScopedClasses['text-white/70'];
        __VLS_styleScopedClasses['mt-5'];
        __VLS_styleScopedClasses['text-lg'];
        __VLS_styleScopedClasses['leading-8'];
        __VLS_styleScopedClasses['text-white/85'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-6'];
        __VLS_styleScopedClasses['text-rose-700'];
        __VLS_styleScopedClasses['sm:px-9'];
        __VLS_styleScopedClasses['grid'];
        __VLS_styleScopedClasses['gap-5'];
        __VLS_styleScopedClasses['md:grid-cols-2'];
        __VLS_styleScopedClasses['xl:grid-cols-3'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['h-64'];
        __VLS_styleScopedClasses['animate-pulse'];
        __VLS_styleScopedClasses['bg-white/55'];
        __VLS_styleScopedClasses['grid'];
        __VLS_styleScopedClasses['gap-5'];
        __VLS_styleScopedClasses['md:grid-cols-2'];
        __VLS_styleScopedClasses['xl:grid-cols-3'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['h-full'];
        __VLS_styleScopedClasses['flex-col'];
        __VLS_styleScopedClasses['px-6'];
        __VLS_styleScopedClasses['py-6'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['items-center'];
        __VLS_styleScopedClasses['justify-between'];
        __VLS_styleScopedClasses['gap-3'];
        __VLS_styleScopedClasses['status-pill'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-medium'];
        __VLS_styleScopedClasses['text-slate-400'];
        __VLS_styleScopedClasses['mt-6'];
        __VLS_styleScopedClasses['text-2xl'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['leading-tight'];
        __VLS_styleScopedClasses['text-slate-900'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['flex-1'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['leading-7'];
        __VLS_styleScopedClasses['text-slate-600'];
        __VLS_styleScopedClasses['mt-6'];
        __VLS_styleScopedClasses['inline-flex'];
        __VLS_styleScopedClasses['items-center'];
        __VLS_styleScopedClasses['gap-2'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-teal-800'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-8'];
        __VLS_styleScopedClasses['text-center'];
        __VLS_styleScopedClasses['sm:px-9'];
        __VLS_styleScopedClasses['section-title'];
        __VLS_styleScopedClasses['muted-copy'];
        __VLS_styleScopedClasses['mt-4'];
    }
    var __VLS_slots;
    return __VLS_slots;
    const __VLS_componentsOption = {};
    let __VLS_name;
    const __VLS_internalComponent = (await import('vue')).defineComponent({
        setup() {
            return {
                articles: articles,
                loading: loading,
                errorMessage: errorMessage,
                router: router,
                authStore: authStore,
                featuredArticle: featuredArticle,
                secondaryArticles: secondaryArticles,
                viewDetail: viewDetail,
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
