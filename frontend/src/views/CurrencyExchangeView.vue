<template>
  <section class="grid gap-6 lg:grid-cols-[0.86fr_1.14fr]">
    <article class="shell-card flex flex-col justify-between px-7 py-8 sm:px-9">
      <div>
        <p class="section-kicker">Exchange Desk</p>
        <h1 class="workbench-title mt-3">把币种转换做得更像一张高密度工作卡。</h1>
        <p class="muted-copy mt-4">
          选择币种组合、输入金额，当前配置支持基于后端返回的汇率表即时换算。
        </p>
      </div>

      <div class="mt-8 grid gap-4">
        <div class="rounded-[24px] border border-slate-200/80 bg-white/70 p-5">
          <p class="text-sm font-semibold text-slate-500">已加载币种</p>
          <p class="mt-2 text-3xl font-semibold text-slate-900">{{ currencies.length }}</p>
          <p class="mt-2 text-sm leading-6 text-slate-600">自动去重后展示所有可选币种。</p>
        </div>
        <div class="rounded-[24px] border border-slate-200/80 bg-gradient-to-br from-teal-900 to-slate-900 p-5 text-white">
          <p class="text-sm font-semibold uppercase tracking-[0.28em] text-white/70">Selected Pair</p>
          <p class="mt-3 text-2xl font-semibold">
            {{ form.fromCurrency || '---' }} / {{ form.toCurrency || '---' }}
          </p>
          <p class="mt-2 text-sm leading-6 text-white/72">
            {{ selectedRate ? `当前汇率 ${selectedRate.rate}` : '请选择完整币种组合以查看实时换算。' }}
          </p>
        </div>
      </div>
    </article>

    <article class="shell-card px-7 py-8 sm:px-9">
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="section-kicker">Quick Convert</p>
          <h2 class="workbench-title mt-3 text-[2rem]">汇率换算</h2>
        </div>
        <span class="status-pill">{{ loading ? '加载中' : '就绪' }}</span>
      </div>

      <div class="mt-8 grid gap-5 sm:grid-cols-2">
        <label>
          <span class="field-label">从货币</span>
          <select v-model="form.fromCurrency" class="field-input">
            <option value="">请选择</option>
            <option v-for="currency in currencies" :key="`from-${currency}`" :value="currency">
              {{ currency }}
            </option>
          </select>
        </label>

        <label>
          <span class="field-label">到货币</span>
          <select v-model="form.toCurrency" class="field-input">
            <option value="">请选择</option>
            <option v-for="currency in currencies" :key="`to-${currency}`" :value="currency">
              {{ currency }}
            </option>
          </select>
        </label>
      </div>

      <div class="mt-5">
        <label>
          <span class="field-label">金额</span>
          <input
            v-model.number="form.amount"
            class="field-input"
            min="0"
            step="0.01"
            type="number"
            placeholder="输入金额"
          />
        </label>
      </div>

      <div class="mt-7 flex flex-wrap items-center gap-3">
        <button class="primary-button" :disabled="loading" @click="exchange">
          计算结果
        </button>
        <button class="secondary-button" @click="resetForm">
          重置
        </button>
      </div>

      <p v-if="errorMessage" class="mt-5 text-sm font-medium text-rose-600">
        {{ errorMessage }}
      </p>

      <div class="mt-8 grid gap-4 md:grid-cols-[1fr_0.74fr]">
        <div class="rounded-[26px] border border-slate-200/80 bg-white/70 p-6">
          <p class="text-sm font-semibold text-slate-500">换算结果</p>
          <p class="mt-4 text-4xl font-semibold text-slate-900">
            {{ formattedResult }}
          </p>
          <p class="mt-3 text-sm leading-6 text-slate-600">
            {{ result === null
              ? '点击“计算结果”后在这里查看换算值。'
              : `${form.amount} ${form.fromCurrency} 可兑换约 ${formattedResult} ${form.toCurrency}` }}
          </p>
        </div>

        <div class="rounded-[26px] border border-dashed border-slate-300 bg-slate-50/80 p-6">
          <p class="text-sm font-semibold text-slate-500">提示</p>
          <ul class="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            <li>币种列表来自后端接口 `/exchangeRates`。</li>
            <li>当前页面会根据现有汇率表寻找精确匹配组合。</li>
            <li>若组合不存在，页面会明确提示而不是返回空白。</li>
          </ul>
        </div>
      </div>
    </article>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import axios from '../axios';

interface ExchangeRate {
  fromCurrency: string;
  toCurrency: string;
  rate: number;
}

const form = ref({
  fromCurrency: '',
  toCurrency: '',
  amount: 100,
});

const loading = ref(false);
const errorMessage = ref('');
const result = ref<number | null>(null);
const currencies = ref<string[]>([]);
const rates = ref<ExchangeRate[]>([]);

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
    const response = await axios.get<ExchangeRate[]>('/exchangeRates');
    rates.value = response.data;
    currencies.value = [...new Set(response.data.flatMap((rate) => [rate.fromCurrency, rate.toCurrency]))];
  } catch (error) {
    console.error('Failed to load currencies', error);
    errorMessage.value = '汇率数据加载失败，请稍后重试。';
  } finally {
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
</script>
  
