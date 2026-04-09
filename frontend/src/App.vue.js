/* __placeholder__ */
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import CapybaraMark from './components/CapybaraMark.vue';
import { useAuthStore } from './store/auth';
const { defineProps, defineSlots, defineEmits, defineExpose, defineModel, defineOptions, withDefaults, } = await import('vue');
const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();
const navItems = [
    { name: 'Home', label: '首页' },
    { name: 'CurrencyExchange', label: '汇率兑换' },
    { name: 'News', label: '资讯中心' },
];
const activeRoute = computed(() => route.name?.toString() ?? 'Home');
const isActive = (name) => activeRoute.value === name;
const goTo = (name) => {
    router.push({ name });
};
const logout = () => {
    authStore.logout();
    router.push({ name: 'Home' });
};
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
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("min-h-screen") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.header, __VLS_intrinsicElements.header)({ ...{ class: ("sticky top-0 z-40 px-4 pb-4 pt-4 sm:px-6 lg:px-8") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mx-auto max-w-7xl") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("shell-card flex flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (...[$event]) => {
                __VLS_ctx.goTo('Home');
                // @ts-ignore
                [goTo,];
            } }, ...{ class: ("flex items-center gap-3 text-left") }, });
    // @ts-ignore
    [CapybaraMark,];
    const __VLS_0 = __VLS_asFunctionalComponent(CapybaraMark, new CapybaraMark({ ...{ class: ("h-11 w-11 shrink-0 rounded-2xl shadow-lg shadow-amber-950/10") }, }));
    const __VLS_1 = __VLS_0({ ...{ class: ("h-11 w-11 shrink-0 rounded-2xl shadow-lg shadow-amber-950/10") }, }, ...__VLS_functionalComponentArgsRest(__VLS_0));
    ({}({ ...{ class: ("h-11 w-11 shrink-0 rounded-2xl shadow-lg shadow-amber-950/10") }, }));
    const __VLS_4 = __VLS_pickFunctionalComponentCtx(CapybaraMark, __VLS_1);
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("text-lg font-semibold text-slate-900") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.nav, __VLS_intrinsicElements.nav)({ ...{ class: ("hidden items-center gap-2 md:flex") }, });
    for (const [item] of __VLS_getVForSourceType((__VLS_ctx.navItems))) {
        __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (...[$event]) => {
                    __VLS_ctx.goTo(item.name);
                    // @ts-ignore
                    [goTo, navItems,];
                } }, key: ((item.name)), ...{ class: ("rounded-full px-4 py-2 text-sm font-semibold transition duration-200") }, ...{ class: ((__VLS_ctx.isActive(item.name)
                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/15'
                    : 'text-slate-600 hover:bg-white/80 hover:text-slate-900')) }, });
        __VLS_styleScopedClasses = (isActive(item.name)
            ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/15'
            : 'text-slate-600 hover:bg-white/80 hover:text-slate-900');
        (item.label);
        // @ts-ignore
        [isActive,];
    }
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("flex items-center gap-2") }, });
    if (__VLS_ctx.authStore.isAuthenticated) {
        __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("status-pill hidden sm:inline-flex") }, });
        // @ts-ignore
        [authStore,];
        __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (__VLS_ctx.logout) }, ...{ class: ("secondary-button") }, });
        // @ts-ignore
        [logout,];
    }
    else {
        __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (...[$event]) => {
                    if (!(!((__VLS_ctx.authStore.isAuthenticated))))
                        return;
                    __VLS_ctx.goTo('Login');
                    // @ts-ignore
                    [goTo,];
                } }, ...{ class: ("secondary-button") }, });
        __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (...[$event]) => {
                    if (!(!((__VLS_ctx.authStore.isAuthenticated))))
                        return;
                    __VLS_ctx.goTo('Register');
                    // @ts-ignore
                    [goTo,];
                } }, ...{ class: ("primary-button") }, });
    }
    __VLS_elementAsFunction(__VLS_intrinsicElements.nav, __VLS_intrinsicElements.nav)({ ...{ class: ("mt-3 flex gap-2 overflow-x-auto md:hidden") }, });
    for (const [item] of __VLS_getVForSourceType((__VLS_ctx.navItems))) {
        __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (...[$event]) => {
                    __VLS_ctx.goTo(item.name);
                    // @ts-ignore
                    [goTo, navItems,];
                } }, key: ((item.name)), ...{ class: ("rounded-full px-4 py-2 text-sm font-semibold transition duration-200") }, ...{ class: ((__VLS_ctx.isActive(item.name)
                    ? 'bg-slate-900 text-white'
                    : 'shell-card text-slate-700')) }, });
        __VLS_styleScopedClasses = (isActive(item.name)
            ? 'bg-slate-900 text-white'
            : 'shell-card text-slate-700');
        (item.label);
        // @ts-ignore
        [isActive,];
    }
    __VLS_elementAsFunction(__VLS_intrinsicElements.main, __VLS_intrinsicElements.main)({ ...{ class: ("px-4 pb-14 sm:px-6 lg:px-8") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mx-auto max-w-7xl") }, });
    const __VLS_5 = {}.RouterView;
    ({}.RouterView);
    __VLS_components.RouterView;
    __VLS_components.routerView;
    // @ts-ignore
    [RouterView,];
    const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({}));
    const __VLS_7 = __VLS_6({}, ...__VLS_functionalComponentArgsRest(__VLS_6));
    ({}({}));
    const __VLS_10 = __VLS_pickFunctionalComponentCtx(__VLS_5, __VLS_7);
    if (typeof __VLS_styleScopedClasses === 'object' && !Array.isArray(__VLS_styleScopedClasses)) {
        __VLS_styleScopedClasses['min-h-screen'];
        __VLS_styleScopedClasses['sticky'];
        __VLS_styleScopedClasses['top-0'];
        __VLS_styleScopedClasses['z-40'];
        __VLS_styleScopedClasses['px-4'];
        __VLS_styleScopedClasses['pb-4'];
        __VLS_styleScopedClasses['pt-4'];
        __VLS_styleScopedClasses['sm:px-6'];
        __VLS_styleScopedClasses['lg:px-8'];
        __VLS_styleScopedClasses['mx-auto'];
        __VLS_styleScopedClasses['max-w-7xl'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['flex-col'];
        __VLS_styleScopedClasses['gap-4'];
        __VLS_styleScopedClasses['px-5'];
        __VLS_styleScopedClasses['py-4'];
        __VLS_styleScopedClasses['md:flex-row'];
        __VLS_styleScopedClasses['md:items-center'];
        __VLS_styleScopedClasses['md:justify-between'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['items-center'];
        __VLS_styleScopedClasses['gap-3'];
        __VLS_styleScopedClasses['text-left'];
        __VLS_styleScopedClasses['h-11'];
        __VLS_styleScopedClasses['w-11'];
        __VLS_styleScopedClasses['shrink-0'];
        __VLS_styleScopedClasses['rounded-2xl'];
        __VLS_styleScopedClasses['shadow-lg'];
        __VLS_styleScopedClasses['shadow-amber-950/10'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['text-lg'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-slate-900'];
        __VLS_styleScopedClasses['hidden'];
        __VLS_styleScopedClasses['items-center'];
        __VLS_styleScopedClasses['gap-2'];
        __VLS_styleScopedClasses['md:flex'];
        __VLS_styleScopedClasses['rounded-full'];
        __VLS_styleScopedClasses['px-4'];
        __VLS_styleScopedClasses['py-2'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['transition'];
        __VLS_styleScopedClasses['duration-200'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['items-center'];
        __VLS_styleScopedClasses['gap-2'];
        __VLS_styleScopedClasses['status-pill'];
        __VLS_styleScopedClasses['hidden'];
        __VLS_styleScopedClasses['sm:inline-flex'];
        __VLS_styleScopedClasses['secondary-button'];
        __VLS_styleScopedClasses['secondary-button'];
        __VLS_styleScopedClasses['primary-button'];
        __VLS_styleScopedClasses['mt-3'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['gap-2'];
        __VLS_styleScopedClasses['overflow-x-auto'];
        __VLS_styleScopedClasses['md:hidden'];
        __VLS_styleScopedClasses['rounded-full'];
        __VLS_styleScopedClasses['px-4'];
        __VLS_styleScopedClasses['py-2'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['transition'];
        __VLS_styleScopedClasses['duration-200'];
        __VLS_styleScopedClasses['px-4'];
        __VLS_styleScopedClasses['pb-14'];
        __VLS_styleScopedClasses['sm:px-6'];
        __VLS_styleScopedClasses['lg:px-8'];
        __VLS_styleScopedClasses['mx-auto'];
        __VLS_styleScopedClasses['max-w-7xl'];
    }
    var __VLS_slots;
    return __VLS_slots;
    const __VLS_componentsOption = {};
    let __VLS_name;
    const __VLS_internalComponent = (await import('vue')).defineComponent({
        setup() {
            return {
                CapybaraMark: CapybaraMark,
                authStore: authStore,
                navItems: navItems,
                isActive: isActive,
                goTo: goTo,
                logout: logout,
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
