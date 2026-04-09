/* __placeholder__ */
import { useRouter } from 'vue-router';
import CapybaraMark from '../components/CapybaraMark.vue';
import { useAuthStore } from '../store/auth';
const { defineProps, defineSlots, defineEmits, defineExpose, defineModel, defineOptions, withDefaults, } = await import('vue');
const router = useRouter();
const authStore = useAuthStore();
const steps = [
    { index: '01', title: '进入汇率页', copy: '快速查看币种组合并直接换算，避免来回切页面。' },
    { index: '02', title: '阅读资讯', copy: '登录后进入新闻流，列表和详情页都有更清晰的阅读层次。' },
    { index: '03', title: '进行互动', copy: '在文章详情页直接点赞，查看当前互动计数。' },
];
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
    __VLS_elementAsFunction(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({ ...{ class: ("grid gap-6 lg:grid-cols-[1.2fr_0.8fr]") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("shell-card relative overflow-hidden px-7 py-8 sm:px-10 sm:py-12") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("absolute inset-y-0 right-0 hidden w-1/3 bg-[radial-gradient(circle_at_top,_rgba(15,118,110,0.16),_transparent_68%)] lg:block") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-center") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("max-w-2xl lg:-translate-y-8") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({ ...{ class: ("mt-4 text-lg font-semibold leading-[1.35] text-slate-900") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("text-teal-700") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("text-amber-700") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("muted-copy mt-6 max-w-xl") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mt-8 flex flex-wrap gap-3") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (...[$event]) => {
                __VLS_ctx.router.push({ name: 'CurrencyExchange' });
                // @ts-ignore
                [router,];
            } }, ...{ class: ("primary-button") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (...[$event]) => {
                __VLS_ctx.router.push({ name: 'News' });
                // @ts-ignore
                [router,];
            } }, ...{ class: ("secondary-button") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("relative overflow-hidden rounded-[32px] border border-white/70 bg-[linear-gradient(160deg,rgba(118,74,45,0.96),rgba(163,105,61,0.92)_58%,rgba(231,154,47,0.92))] p-6 text-white shadow-[0_24px_70px_-36px_rgba(120,53,15,0.75)]") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.2),_transparent_56%)]") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("relative") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-white/70") }, });
    // @ts-ignore
    [CapybaraMark,];
    const __VLS_0 = __VLS_asFunctionalComponent(CapybaraMark, new CapybaraMark({ ...{ class: ("mx-auto mt-5 h-40 w-40 sm:h-44 sm:w-44") }, }));
    const __VLS_1 = __VLS_0({ ...{ class: ("mx-auto mt-5 h-40 w-40 sm:h-44 sm:w-44") }, }, ...__VLS_functionalComponentArgsRest(__VLS_0));
    ({}({ ...{ class: ("mx-auto mt-5 h-40 w-40 sm:h-44 sm:w-44") }, }));
    const __VLS_4 = __VLS_pickFunctionalComponentCtx(CapybaraMark, __VLS_1);
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-5 text-lg font-semibold") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-2 text-sm leading-6 text-white/80") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mt-5 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/10 px-4 py-3") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("text-xs uppercase tracking-[0.26em] text-white/60") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("whitespace-nowrap text-sm font-semibold text-white/92") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("grid gap-6") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card px-7 py-7") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
    if (__VLS_ctx.authStore.isAuthenticated) {
        __VLS_elementAsFunction(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({ ...{ class: ("section-title mt-3 text-[2rem]") }, });
        // @ts-ignore
        [authStore,];
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("muted-copy mt-4") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (...[$event]) => {
                    if (!((__VLS_ctx.authStore.isAuthenticated)))
                        return;
                    __VLS_ctx.router.push({ name: 'News' });
                    // @ts-ignore
                    [router,];
                } }, ...{ class: ("mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-800") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ "aria-hidden": ("true"), });
    }
    else {
        __VLS_elementAsFunction(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({ ...{ class: ("section-title mt-3 text-[2rem]") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("muted-copy mt-4") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mt-6 flex flex-wrap gap-3") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (...[$event]) => {
                    if (!(!((__VLS_ctx.authStore.isAuthenticated))))
                        return;
                    __VLS_ctx.router.push({ name: 'Login' });
                    // @ts-ignore
                    [router,];
                } }, ...{ class: ("inline-flex items-center gap-2 text-sm font-semibold text-teal-800") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ "aria-hidden": ("true"), });
        __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (...[$event]) => {
                    if (!(!((__VLS_ctx.authStore.isAuthenticated))))
                        return;
                    __VLS_ctx.router.push({ name: 'Register' });
                    // @ts-ignore
                    [router,];
                } }, ...{ class: ("inline-flex items-center gap-2 text-sm font-semibold text-amber-800") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ "aria-hidden": ("true"), });
    }
    __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card px-7 py-7") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mt-5 space-y-4") }, });
    for (const [step] of __VLS_getVForSourceType((__VLS_ctx.steps))) {
        __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ key: ((step.title)), ...{ class: ("flex items-start gap-4 rounded-[22px] border border-slate-200/80 bg-white/70 p-4") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold text-white") }, });
        (step.index);
        // @ts-ignore
        [steps,];
        __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("text-base font-semibold text-slate-900") }, });
        (step.title);
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-1 text-sm leading-6 text-slate-600") }, });
        (step.copy);
    }
    if (typeof __VLS_styleScopedClasses === 'object' && !Array.isArray(__VLS_styleScopedClasses)) {
        __VLS_styleScopedClasses['grid'];
        __VLS_styleScopedClasses['gap-6'];
        __VLS_styleScopedClasses['lg:grid-cols-[1.2fr_0.8fr]'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['relative'];
        __VLS_styleScopedClasses['overflow-hidden'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-8'];
        __VLS_styleScopedClasses['sm:px-10'];
        __VLS_styleScopedClasses['sm:py-12'];
        __VLS_styleScopedClasses['absolute'];
        __VLS_styleScopedClasses['inset-y-0'];
        __VLS_styleScopedClasses['right-0'];
        __VLS_styleScopedClasses['hidden'];
        __VLS_styleScopedClasses['w-1/3'];
        __VLS_styleScopedClasses['bg-[radial-gradient(circle_at_top,_rgba(15,118,110,0.16),_transparent_68%)]'];
        __VLS_styleScopedClasses['lg:block'];
        __VLS_styleScopedClasses['relative'];
        __VLS_styleScopedClasses['grid'];
        __VLS_styleScopedClasses['gap-8'];
        __VLS_styleScopedClasses['lg:grid-cols-[minmax(0,1fr)_240px]'];
        __VLS_styleScopedClasses['lg:items-center'];
        __VLS_styleScopedClasses['max-w-2xl'];
        __VLS_styleScopedClasses['lg:-translate-y-8'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['text-lg'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['leading-[1.35]'];
        __VLS_styleScopedClasses['text-slate-900'];
        __VLS_styleScopedClasses['text-teal-700'];
        __VLS_styleScopedClasses['text-amber-700'];
        __VLS_styleScopedClasses['muted-copy'];
        __VLS_styleScopedClasses['mt-6'];
        __VLS_styleScopedClasses['max-w-xl'];
        __VLS_styleScopedClasses['mt-8'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['flex-wrap'];
        __VLS_styleScopedClasses['gap-3'];
        __VLS_styleScopedClasses['primary-button'];
        __VLS_styleScopedClasses['secondary-button'];
        __VLS_styleScopedClasses['relative'];
        __VLS_styleScopedClasses['overflow-hidden'];
        __VLS_styleScopedClasses['rounded-[32px]'];
        __VLS_styleScopedClasses['border'];
        __VLS_styleScopedClasses['border-white/70'];
        __VLS_styleScopedClasses['bg-[linear-gradient(160deg,rgba(118,74,45,0.96),rgba(163,105,61,0.92)_58%,rgba(231,154,47,0.92))]'];
        __VLS_styleScopedClasses['p-6'];
        __VLS_styleScopedClasses['text-white'];
        __VLS_styleScopedClasses['shadow-[0_24px_70px_-36px_rgba(120,53,15,0.75)]'];
        __VLS_styleScopedClasses['absolute'];
        __VLS_styleScopedClasses['inset-0'];
        __VLS_styleScopedClasses['bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.2),_transparent_56%)]'];
        __VLS_styleScopedClasses['relative'];
        __VLS_styleScopedClasses['text-[0.72rem]'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['uppercase'];
        __VLS_styleScopedClasses['tracking-[0.34em]'];
        __VLS_styleScopedClasses['text-white/70'];
        __VLS_styleScopedClasses['mx-auto'];
        __VLS_styleScopedClasses['mt-5'];
        __VLS_styleScopedClasses['h-40'];
        __VLS_styleScopedClasses['w-40'];
        __VLS_styleScopedClasses['sm:h-44'];
        __VLS_styleScopedClasses['sm:w-44'];
        __VLS_styleScopedClasses['mt-5'];
        __VLS_styleScopedClasses['text-lg'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['mt-2'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['leading-6'];
        __VLS_styleScopedClasses['text-white/80'];
        __VLS_styleScopedClasses['mt-5'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['items-center'];
        __VLS_styleScopedClasses['gap-3'];
        __VLS_styleScopedClasses['rounded-2xl'];
        __VLS_styleScopedClasses['border'];
        __VLS_styleScopedClasses['border-white/15'];
        __VLS_styleScopedClasses['bg-black/10'];
        __VLS_styleScopedClasses['px-4'];
        __VLS_styleScopedClasses['py-3'];
        __VLS_styleScopedClasses['text-xs'];
        __VLS_styleScopedClasses['uppercase'];
        __VLS_styleScopedClasses['tracking-[0.26em]'];
        __VLS_styleScopedClasses['text-white/60'];
        __VLS_styleScopedClasses['whitespace-nowrap'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-white/92'];
        __VLS_styleScopedClasses['grid'];
        __VLS_styleScopedClasses['gap-6'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-7'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['section-title'];
        __VLS_styleScopedClasses['mt-3'];
        __VLS_styleScopedClasses['text-[2rem]'];
        __VLS_styleScopedClasses['muted-copy'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['mt-6'];
        __VLS_styleScopedClasses['inline-flex'];
        __VLS_styleScopedClasses['items-center'];
        __VLS_styleScopedClasses['gap-2'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-teal-800'];
        __VLS_styleScopedClasses['section-title'];
        __VLS_styleScopedClasses['mt-3'];
        __VLS_styleScopedClasses['text-[2rem]'];
        __VLS_styleScopedClasses['muted-copy'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['mt-6'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['flex-wrap'];
        __VLS_styleScopedClasses['gap-3'];
        __VLS_styleScopedClasses['inline-flex'];
        __VLS_styleScopedClasses['items-center'];
        __VLS_styleScopedClasses['gap-2'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-teal-800'];
        __VLS_styleScopedClasses['inline-flex'];
        __VLS_styleScopedClasses['items-center'];
        __VLS_styleScopedClasses['gap-2'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-amber-800'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-7'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['mt-5'];
        __VLS_styleScopedClasses['space-y-4'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['items-start'];
        __VLS_styleScopedClasses['gap-4'];
        __VLS_styleScopedClasses['rounded-[22px]'];
        __VLS_styleScopedClasses['border'];
        __VLS_styleScopedClasses['border-slate-200/80'];
        __VLS_styleScopedClasses['bg-white/70'];
        __VLS_styleScopedClasses['p-4'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['h-10'];
        __VLS_styleScopedClasses['w-10'];
        __VLS_styleScopedClasses['shrink-0'];
        __VLS_styleScopedClasses['items-center'];
        __VLS_styleScopedClasses['justify-center'];
        __VLS_styleScopedClasses['rounded-2xl'];
        __VLS_styleScopedClasses['bg-slate-900'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-white'];
        __VLS_styleScopedClasses['text-base'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-slate-900'];
        __VLS_styleScopedClasses['mt-1'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['leading-6'];
        __VLS_styleScopedClasses['text-slate-600'];
    }
    var __VLS_slots;
    return __VLS_slots;
    const __VLS_componentsOption = {};
    let __VLS_name;
    const __VLS_internalComponent = (await import('vue')).defineComponent({
        setup() {
            return {
                CapybaraMark: CapybaraMark,
                router: router,
                authStore: authStore,
                steps: steps,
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
