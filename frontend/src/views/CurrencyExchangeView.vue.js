/* __placeholder__ */
import { computed, onMounted, ref } from 'vue';
import axios from '../axios';
const { defineProps, defineSlots, defineEmits, defineExpose, defineModel, defineOptions, withDefaults, } = await import('vue');
const form = ref({
    fromCurrency: '',
    toCurrency: '',
    amount: 100,
});
const loading = ref(false);
const errorMessage = ref('');
const result = ref(null);
const currencies = ref([]);
const rates = ref([]);
const selectedRate = computed(() => {
    return rates.value.find((rate) => {
        return rate.fromCurrency === form.value.fromCurrency && rate.toCurrency === form.value.toCurrency;
    }) ?? null;
});
const formattedResult = computed(() => {
    if (result.value === null) {
        return '--';
    }
    return new Intl.NumberFormat('zh-CN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
    }).format(result.value);
});
const fetchCurrencies = async () => {
    loading.value = true;
    errorMessage.value = '';
    try {
        const response = await axios.get('/exchangeRates');
        rates.value = response.data;
        currencies.value = [...new Set(response.data.flatMap((rate) => [rate.fromCurrency, rate.toCurrency]))];
    }
    catch (error) {
        console.error('Failed to load currencies', error);
        errorMessage.value = '汇率数据加载失败，请稍后重试。';
    }
    finally {
        loading.value = false;
    }
};
const exchange = () => {
    errorMessage.value = '';
    if (!form.value.fromCurrency || !form.value.toCurrency) {
        result.value = null;
        errorMessage.value = '请先选择完整的币种组合。';
        return;
    }
    if (!form.value.amount || form.value.amount <= 0) {
        result.value = null;
        errorMessage.value = '请输入大于 0 的金额。';
        return;
    }
    if (!selectedRate.value) {
        result.value = null;
        errorMessage.value = '当前汇率表中没有这组货币的换算关系。';
        return;
    }
    result.value = form.value.amount * selectedRate.value.rate;
};
const resetForm = () => {
    form.value = {
        fromCurrency: '',
        toCurrency: '',
        amount: 100,
    };
    result.value = null;
    errorMessage.value = '';
};
onMounted(fetchCurrencies);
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
    __VLS_elementAsFunction(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({ ...{ class: ("grid gap-6 lg:grid-cols-[0.86fr_1.14fr]") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card flex flex-col justify-between px-7 py-8 sm:px-9") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({ ...{ class: ("workbench-title mt-3") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("muted-copy mt-4") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mt-8 grid gap-4") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("rounded-[24px] border border-slate-200/80 bg-white/70 p-5") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("text-sm font-semibold text-slate-500") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-2 text-3xl font-semibold text-slate-900") }, });
    (__VLS_ctx.currencies.length);
    // @ts-ignore
    [currencies,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-2 text-sm leading-6 text-slate-600") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("rounded-[24px] border border-slate-200/80 bg-gradient-to-br from-teal-900 to-slate-900 p-5 text-white") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("text-sm font-semibold uppercase tracking-[0.28em] text-white/70") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-3 text-2xl font-semibold") }, });
    (__VLS_ctx.form.fromCurrency || '---');
    (__VLS_ctx.form.toCurrency || '---');
    // @ts-ignore
    [form, form,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-2 text-sm leading-6 text-white/72") }, });
    (__VLS_ctx.selectedRate ? `当前汇率 ${__VLS_ctx.selectedRate.rate}` : '请选择完整币种组合以查看实时换算。');
    // @ts-ignore
    [selectedRate, selectedRate,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.article, __VLS_intrinsicElements.article)({ ...{ class: ("shell-card px-7 py-8 sm:px-9") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("flex items-start justify-between gap-4") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("section-kicker") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({ ...{ class: ("workbench-title mt-3 text-[2rem]") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("status-pill") }, });
    (__VLS_ctx.loading ? '加载中' : '就绪');
    // @ts-ignore
    [loading,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mt-8 grid gap-5 sm:grid-cols-2") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)({});
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("field-label") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.select, __VLS_intrinsicElements.select)({ value: ((__VLS_ctx.form.fromCurrency)), ...{ class: ("field-input") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.option, __VLS_intrinsicElements.option)({ value: (""), });
    // @ts-ignore
    [form,];
    for (const [currency] of __VLS_getVForSourceType((__VLS_ctx.currencies))) {
        __VLS_elementAsFunction(__VLS_intrinsicElements.option, __VLS_intrinsicElements.option)({ key: ((`from-${currency}`)), value: ((currency)), });
        (currency);
        // @ts-ignore
        [currencies,];
    }
    __VLS_elementAsFunction(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)({});
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("field-label") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.select, __VLS_intrinsicElements.select)({ value: ((__VLS_ctx.form.toCurrency)), ...{ class: ("field-input") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.option, __VLS_intrinsicElements.option)({ value: (""), });
    // @ts-ignore
    [form,];
    for (const [currency] of __VLS_getVForSourceType((__VLS_ctx.currencies))) {
        __VLS_elementAsFunction(__VLS_intrinsicElements.option, __VLS_intrinsicElements.option)({ key: ((`to-${currency}`)), value: ((currency)), });
        (currency);
        // @ts-ignore
        [currencies,];
    }
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mt-5") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)({});
    __VLS_elementAsFunction(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({ ...{ class: ("field-label") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.input)({ ...{ class: ("field-input") }, min: ("0"), step: ("0.01"), type: ("number"), placeholder: ("输入金额"), });
    (__VLS_ctx.form.amount);
    // @ts-ignore
    [form,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mt-7 flex flex-wrap items-center gap-3") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (__VLS_ctx.exchange) }, ...{ class: ("primary-button") }, disabled: ((__VLS_ctx.loading)), });
    // @ts-ignore
    [loading, exchange,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({ ...{ onClick: (__VLS_ctx.resetForm) }, ...{ class: ("secondary-button") }, });
    // @ts-ignore
    [resetForm,];
    if (__VLS_ctx.errorMessage) {
        __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-5 text-sm font-medium text-rose-600") }, });
        (__VLS_ctx.errorMessage);
        // @ts-ignore
        [errorMessage, errorMessage,];
    }
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("mt-8 grid gap-4 md:grid-cols-[1fr_0.74fr]") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("rounded-[26px] border border-slate-200/80 bg-white/70 p-6") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("text-sm font-semibold text-slate-500") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-4 text-4xl font-semibold text-slate-900") }, });
    (__VLS_ctx.formattedResult);
    // @ts-ignore
    [formattedResult,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("mt-3 text-sm leading-6 text-slate-600") }, });
    (__VLS_ctx.result === null
        ? '点击“计算结果”后在这里查看换算值。'
        : `${__VLS_ctx.form.amount} ${__VLS_ctx.form.fromCurrency} 可兑换约 ${__VLS_ctx.formattedResult} ${__VLS_ctx.form.toCurrency}`);
    // @ts-ignore
    [form, form, form, formattedResult, result,];
    __VLS_elementAsFunction(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({ ...{ class: ("rounded-[26px] border border-dashed border-slate-300 bg-slate-50/80 p-6") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({ ...{ class: ("text-sm font-semibold text-slate-500") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.ul, __VLS_intrinsicElements.ul)({ ...{ class: ("mt-4 space-y-3 text-sm leading-6 text-slate-600") }, });
    __VLS_elementAsFunction(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({});
    __VLS_elementAsFunction(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({});
    __VLS_elementAsFunction(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({});
    if (typeof __VLS_styleScopedClasses === 'object' && !Array.isArray(__VLS_styleScopedClasses)) {
        __VLS_styleScopedClasses['grid'];
        __VLS_styleScopedClasses['gap-6'];
        __VLS_styleScopedClasses['lg:grid-cols-[0.86fr_1.14fr]'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['flex-col'];
        __VLS_styleScopedClasses['justify-between'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-8'];
        __VLS_styleScopedClasses['sm:px-9'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['workbench-title'];
        __VLS_styleScopedClasses['mt-3'];
        __VLS_styleScopedClasses['muted-copy'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['mt-8'];
        __VLS_styleScopedClasses['grid'];
        __VLS_styleScopedClasses['gap-4'];
        __VLS_styleScopedClasses['rounded-[24px]'];
        __VLS_styleScopedClasses['border'];
        __VLS_styleScopedClasses['border-slate-200/80'];
        __VLS_styleScopedClasses['bg-white/70'];
        __VLS_styleScopedClasses['p-5'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-slate-500'];
        __VLS_styleScopedClasses['mt-2'];
        __VLS_styleScopedClasses['text-3xl'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-slate-900'];
        __VLS_styleScopedClasses['mt-2'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['leading-6'];
        __VLS_styleScopedClasses['text-slate-600'];
        __VLS_styleScopedClasses['rounded-[24px]'];
        __VLS_styleScopedClasses['border'];
        __VLS_styleScopedClasses['border-slate-200/80'];
        __VLS_styleScopedClasses['bg-gradient-to-br'];
        __VLS_styleScopedClasses['from-teal-900'];
        __VLS_styleScopedClasses['to-slate-900'];
        __VLS_styleScopedClasses['p-5'];
        __VLS_styleScopedClasses['text-white'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['uppercase'];
        __VLS_styleScopedClasses['tracking-[0.28em]'];
        __VLS_styleScopedClasses['text-white/70'];
        __VLS_styleScopedClasses['mt-3'];
        __VLS_styleScopedClasses['text-2xl'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['mt-2'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['leading-6'];
        __VLS_styleScopedClasses['text-white/72'];
        __VLS_styleScopedClasses['shell-card'];
        __VLS_styleScopedClasses['px-7'];
        __VLS_styleScopedClasses['py-8'];
        __VLS_styleScopedClasses['sm:px-9'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['items-start'];
        __VLS_styleScopedClasses['justify-between'];
        __VLS_styleScopedClasses['gap-4'];
        __VLS_styleScopedClasses['section-kicker'];
        __VLS_styleScopedClasses['workbench-title'];
        __VLS_styleScopedClasses['mt-3'];
        __VLS_styleScopedClasses['text-[2rem]'];
        __VLS_styleScopedClasses['status-pill'];
        __VLS_styleScopedClasses['mt-8'];
        __VLS_styleScopedClasses['grid'];
        __VLS_styleScopedClasses['gap-5'];
        __VLS_styleScopedClasses['sm:grid-cols-2'];
        __VLS_styleScopedClasses['field-label'];
        __VLS_styleScopedClasses['field-input'];
        __VLS_styleScopedClasses['field-label'];
        __VLS_styleScopedClasses['field-input'];
        __VLS_styleScopedClasses['mt-5'];
        __VLS_styleScopedClasses['field-label'];
        __VLS_styleScopedClasses['field-input'];
        __VLS_styleScopedClasses['mt-7'];
        __VLS_styleScopedClasses['flex'];
        __VLS_styleScopedClasses['flex-wrap'];
        __VLS_styleScopedClasses['items-center'];
        __VLS_styleScopedClasses['gap-3'];
        __VLS_styleScopedClasses['primary-button'];
        __VLS_styleScopedClasses['secondary-button'];
        __VLS_styleScopedClasses['mt-5'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-medium'];
        __VLS_styleScopedClasses['text-rose-600'];
        __VLS_styleScopedClasses['mt-8'];
        __VLS_styleScopedClasses['grid'];
        __VLS_styleScopedClasses['gap-4'];
        __VLS_styleScopedClasses['md:grid-cols-[1fr_0.74fr]'];
        __VLS_styleScopedClasses['rounded-[26px]'];
        __VLS_styleScopedClasses['border'];
        __VLS_styleScopedClasses['border-slate-200/80'];
        __VLS_styleScopedClasses['bg-white/70'];
        __VLS_styleScopedClasses['p-6'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-slate-500'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['text-4xl'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-slate-900'];
        __VLS_styleScopedClasses['mt-3'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['leading-6'];
        __VLS_styleScopedClasses['text-slate-600'];
        __VLS_styleScopedClasses['rounded-[26px]'];
        __VLS_styleScopedClasses['border'];
        __VLS_styleScopedClasses['border-dashed'];
        __VLS_styleScopedClasses['border-slate-300'];
        __VLS_styleScopedClasses['bg-slate-50/80'];
        __VLS_styleScopedClasses['p-6'];
        __VLS_styleScopedClasses['text-sm'];
        __VLS_styleScopedClasses['font-semibold'];
        __VLS_styleScopedClasses['text-slate-500'];
        __VLS_styleScopedClasses['mt-4'];
        __VLS_styleScopedClasses['space-y-3'];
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
                form: form,
                loading: loading,
                errorMessage: errorMessage,
                result: result,
                currencies: currencies,
                selectedRate: selectedRate,
                formattedResult: formattedResult,
                exchange: exchange,
                resetForm: resetForm,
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
