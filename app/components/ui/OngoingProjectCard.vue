<script setup lang="ts">
import type { OngoingProject } from "~/data/ongoing-projects";

const props = defineProps<{
    project: OngoingProject;
}>();

const emit = defineEmits<{
    open: [project: OngoingProject];
}>();

const coverImage = computed(() => props.project.images[0]);

function openGallery() {
    emit("open", props.project);
}
</script>

<template>
    <article
        class="group flex h-full flex-col overflow-hidden border border-white/10 bg-white/5 transition-colors duration-300 hover:border-white/20"
    >
        <div class="relative aspect-[4/3] overflow-hidden bg-navy-900">
            <img
                v-if="coverImage"
                :src="coverImage.src"
                :alt="coverImage.alt"
                loading="lazy"
                decoding="async"
                width="960"
                height="1280"
                class="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div
                class="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"
                aria-hidden="true"
            />

            <span
                class="absolute left-4 top-4 inline-flex items-center gap-1.5 border border-orange-300/40 bg-navy-950/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-200 backdrop-blur"
            >
                <span
                    class="size-1.5 rounded-full bg-orange-400"
                    aria-hidden="true"
                />
                Sedang Berjalan
            </span>

            <span
                class="absolute right-4 top-4 inline-flex items-center gap-1.5 border border-white/15 bg-navy-950/80 px-2.5 py-1 text-[11px] font-semibold text-white/80 backdrop-blur"
            >
                <UIcon
                    name="i-lucide-images"
                    class="size-3.5"
                    aria-hidden="true"
                />
                {{ project.images.length }} Foto
            </span>
        </div>

        <div class="flex flex-1 flex-col p-6">
            <p
                class="text-xs font-semibold uppercase tracking-[0.14em] text-orange-300"
            >
                {{ project.category }}
            </p>
            <h3
                class="mt-3 font-display text-2xl font-bold tracking-tight text-white"
            >
                {{ project.title }}
            </h3>

            <div class="mt-auto pt-6">
                <BaseButton
                    variant="outline-light"
                    icon="i-lucide-images"
                    @click="openGallery"
                >
                    {{
                        project.images.length > 1
                            ? "Lihat Gambar Lainnya"
                            : "Lihat Gambar"
                    }}
                </BaseButton>
            </div>
        </div>
    </article>
</template>
