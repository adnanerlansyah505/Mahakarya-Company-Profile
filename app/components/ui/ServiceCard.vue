<script setup lang="ts">
import type { ServiceItem } from "~/data/services";

defineProps<{
    service: ServiceItem;
}>();
</script>

<template>
    <BaseCard
        class="group h-full overflow-hidden"
        :hoverable="true"
        :ui="{ body: 'p-0 sm:p-0' }"
    >
        <div class="relative aspect-[4/3] overflow-hidden bg-charcoal-100">
            <img
                :src="service.image"
                :alt="service.imageAlt"
                loading="lazy"
                decoding="async"
                width="1228"
                height="736"
                class="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
        </div>

        <div class="flex h-full flex-col p-5 sm:p-6">
            <div class="flex items-start justify-between gap-4">
                <div
                    class="flex size-11 items-center justify-center rounded-xl bg-orange-50 text-orange-700 ring-1 ring-orange-100"
                >
                    <UIcon :name="service.icon" class="size-5" />
                </div>
                <span
                    class="font-display text-sm font-semibold tracking-[0.12em] text-charcoal-400"
                >
                    {{ service.number }}
                </span>
            </div>

            <div class="flex-1">
                <h3
                    class="mt-5 font-display text-xl font-bold tracking-tight text-navy-900"
                >
                    {{ service.title }}
                </h3>
                <p
                    class="mt-3 text-sm leading-relaxed text-charcoal-600 sm:text-[15px]"
                >
                    {{ service.description }}
                </p>
            </div>

            <div class="mt-auto pt-6">
                <a
                    href="#kontak"
                    class="inline-flex items-center gap-2 text-sm font-semibold text-navy-700 transition-colors hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
                >
                    Pelajari Selengkapnya
                    <UIcon name="i-lucide-arrow-right" class="size-4" />
                </a>
            </div>
        </div>
    </BaseCard>
</template>
