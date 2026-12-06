<script setup lang="ts">
import type { PortfolioItem } from "~/data/portfolio";

defineProps<{
    item: PortfolioItem;
}>();
</script>

<template>
    <BaseCard
        class="group flex h-full flex-col overflow-hidden"
        :hoverable="true"
        :ui="{ body: 'flex flex-1 flex-col p-0 sm:p-0' }"
    >
        <div class="relative aspect-[4/5] overflow-hidden bg-charcoal-100">
            <img
                :src="item.image"
                :alt="item.imageAlt"
                loading="lazy"
                decoding="async"
                width="960"
                height="1280"
                class="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
        </div>

        <div class="flex flex-1 flex-col p-5 sm:p-6">
            <p
                class="text-xs font-semibold uppercase tracking-[0.14em] text-orange-700"
            >
                {{ item.category }}
            </p>
            <h3
                class="mt-3 pb-2 font-display text-xl font-bold tracking-tight text-navy-900"
            >
                {{ item.title }}
            </h3>
            <div class="mt-auto border-t border-charcoal-200/70 pt-4">
                <a
                    href="#kontak"
                    class="inline-flex items-center gap-2 text-sm font-semibold text-navy-700 transition-colors hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
                >
                    Lihat Detail
                    <UIcon name="i-lucide-arrow-right" class="size-4" />
                </a>
            </div>
        </div>
    </BaseCard>
</template>
