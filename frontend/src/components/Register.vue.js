/* __placeholder__ */
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { useAuthStore } from '../store/auth';
const { defineProps, defineSlots, defineEmits, defineExpose, defineModel, defineOptions, withDefaults, } = await import('vue');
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
    }
    catch {
        ElMessage.error('注册失败，请重试。');
    }
    finally {
        isSubmitting.value = false;
    }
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
    __VLS_elementAsFunction(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({ ...{ class: ("grid gap-6 lg:grid-cols-[1.02fr_0.98fr]") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card px-7 py-9 sm:px-9") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({ ...{ class: ("section-title mt-3") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("muted-copy mt-4") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.form, __VLS_intrinsicElements.form)({ ...{ onSubmit: (__VLS_ctx.register) }, ...{ class: ("mt-8 space-y-6") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)({ ...{ class: ("block") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("field-label") }, });
    // @ts-ignore
    [register,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.input)({ ...{ class: ("field-input") }, placeholder: ("请输入用户名"), });
    (__VLS_ctx.form.username);
    // @ts-ignore
    [form,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)({ ...{ class: ("block") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("field-label") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.input)({ ...{ class: ("field-input") }, type: ("password"), placeholder: ("请输入密码"), });
    (__VLS_ctx.form.password);
    // @ts-ignore
    [form,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ class: ("primary-button w-full") }, disabled: ((__VLS_ctx.isSubmitting)), type: ("submit"), });
    (__VLS_ctx.isSubmitting ? '注册中...' : '注册');
    // @ts-ignore
    [isSubmitting, isSubmitting,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-6 text-sm text-slate-500") }, });
    const __VLS_0 = {}.RouterLink;
    ({}.RouterLink);
    ({}.RouterLink);
    __VLS_components.RouterLink;
    __VLS_components.RouterLink;
    // @ts-ignore
    [RouterLink, RouterLink,];
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({ ...{ class: ("font-semibold text-teal-800") }, to: ("/login"), }));
    const __VLS_2 = __VLS_1({ ...{ class: ("font-semibold text-teal-800") }, to: ("/login"), }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    ({}({ ...{ class: ("font-semibold text-teal-800") }, to: ("/login"), }));
    (__VLS_5.slots).default;
    const __VLS_5 = __VLS_pickFunctionalComponentCtx(__VLS_0, __VLS_2);
    __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card overflow-hidden bg-[linear-gradient(145deg,rgba(217,119,6,0.92),rgba(15,118,110,0.86))] px-7 py-9 text-white sm:px-9") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker text-white/70") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({ ...{ class: ("section-title mt-4 text-[2.2rem] text-white") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mt-8 space-y-4") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("rounded-[22px] border border-white/16 bg-white/12 p-4") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("text-sm font-semibold") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-2 text-sm leading-6 text-white/80") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("rounded-[22px] border border-white/16 bg-white/12 p-4") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("text-sm font-semibold") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-2 text-sm leading-6 text-white/80") }, });
    if (typeof __VLS_styleScopedClasses === 'object' && !Array.isArray(__VLS_styleScopedClasses)) {
        __VLS_styleScopedClasses['grid'];
        __VLS_styleScopedClasses['gap-6'];
        __VLS_styleScopedClasses['lg:grid-cols-[1.02fr_0.98fr]'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-9'];
        __VLS_styleScopedClasses['sm:px-9'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['section-title'];
        __VLS_styleScopedClasses['mt-3'];
        __VLS_styleScopedClasses['muted-copy'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['mt-8'];
        __VLS_styleScopedClasses['space-y-6'];
        __VLS_styleScopedClasses['block'];
        __VLS_styleScopedClasses['field-label'];
        __VLS_styleScopedClasses['field-input'];
        __VLS_styleScopedClasses['block'];
        __VLS_styleScopedClasses['field-label'];
        __VLS_styleScopedClasses['field-input'];
        __VLS_styleScopedClasses['primary-button'];
        __VLS_styleScopedClasses['w-full'];
        __VLS_styleScopedClasses['mt-6'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['text-slate-500'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-teal-800'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['overflow-hidden'];
        __VLS_styleScopedClasses['bg-[linear-gradient(145deg,rgba(217,119,6,0.92),rgba(15,118,110,0.86))]'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-9'];
        __VLS_styleScopedClasses['text-white'];
        __VLS_styleScopedClasses['sm:px-9'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['text-white/70'];
        __VLS_styleScopedClasses['section-title'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['text-[2.2rem]'];
        __VLS_styleScopedClasses['text-white'];
        __VLS_styleScopedClasses['mt-8'];
        __VLS_styleScopedClasses['space-y-4'];
        __VLS_styleScopedClasses['rounded-[22px]'];
        __VLS_styleScopedClasses['border'];
        __VLS_styleScopedClasses['border-white/16'];
        __VLS_styleScopedClasses['bg-white/12'];
        __VLS_styleScopedClasses['p-4'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['mt-2'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['leading-6'];
        __VLS_styleScopedClasses['text-white/80'];
        __VLS_styleScopedClasses['rounded-[22px]'];
        __VLS_styleScopedClasses['border'];
        __VLS_styleScopedClasses['border-white/16'];
        __VLS_styleScopedClasses['bg-white/12'];
        __VLS_styleScopedClasses['p-4'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['mt-2'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['leading-6'];
        __VLS_styleScopedClasses['text-white/80'];
    }
    var __VLS_slots;
    return __VLS_slots;
    const __VLS_componentsOption = {};
    let __VLS_name;
    const __VLS_internalComponent = (await import('vue')).defineComponent({
        setup() {
            return {
                form: form,
                isSubmitting: isSubmitting,
                register: register,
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
