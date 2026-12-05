<script setup lang="ts">
import type { LegalDocumentItem } from "~/data/legal-documents";

interface Props {
    open: boolean;
    document: LegalDocumentItem | null;
}

const props = defineProps<Props>();

const emit = defineEmits<{
    "update:open": [value: boolean];
}>();

const isOpen = computed({
    get: () => props.open,
    set: (value: boolean) => emit("update:open", value),
});

const isLoading = ref(false);
const isDownloading = ref(false);
const previewError = ref<string | null>(null);
const downloadError = ref<string | null>(null);
const iframeSrc = ref<string | null>(null);

let loadTimeout: ReturnType<typeof setTimeout> | undefined;

const previewPath = computed(() => props.document?.publicPreviewPath ?? null);

const primaryValue = computed(
    () => props.document?.status ?? props.document?.documentNumber ?? "—",
);

const downloadFileName = computed(() =>
    props.document ? `${props.document.title}.pdf` : "dokumen-legalitas.pdf",
);

const showFallback = computed(
    () => !previewPath.value || Boolean(previewError.value),
);

function clearLoadTimeout() {
    if (loadTimeout) {
        clearTimeout(loadTimeout);
        loadTimeout = undefined;
    }
}

function resetPreview() {
    clearLoadTimeout();
    isLoading.value = false;
    previewError.value = null;
    downloadError.value = null;
    iframeSrc.value = null;
}

function startPreview() {
    resetPreview();

    if (!previewPath.value) {
        previewError.value = "Dokumen tidak dapat ditampilkan saat ini.";
        return;
    }

    isLoading.value = true;
    iframeSrc.value = previewPath.value;

    loadTimeout = setTimeout(() => {
        if (!isLoading.value) {
            return;
        }

        previewError.value =
            "Dokumen membutuhkan waktu terlalu lama untuk dimuat.";
        iframeSrc.value = null;
        isLoading.value = false;
    }, 20000);
}

function handleIframeLoad() {
    isLoading.value = false;
    clearLoadTimeout();
}

function handleIframeError() {
    clearLoadTimeout();
    previewError.value = "Dokumen tidak dapat ditampilkan oleh browser.";
    iframeSrc.value = null;
    isLoading.value = false;
}

async function downloadDocument() {
    if (!previewPath.value || isDownloading.value) {
        return;
    }

    isDownloading.value = true;
    downloadError.value = null;

    try {
        const response = await fetch(previewPath.value, { cache: "no-store" });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = objectUrl;
        link.download = downloadFileName.value;
        document.body.appendChild(link);
        link.click();
        link.remove();

        // Keep the object URL alive long enough for the browser to finish
        // writing the downloaded file, then release it.
        setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
    } catch (error) {
        console.error("Gagal mengunduh dokumen", error);
        downloadError.value = "Dokumen gagal diunduh. Silakan coba lagi.";
    } finally {
        isDownloading.value = false;
    }
}

function closePreview() {
    isOpen.value = false;
}

watch(
    () => [props.open, props.document?.id] as const,
    ([open]) => {
        if (open) {
            startPreview();
        } else {
            resetPreview();
        }
    },
    { immediate: true },
);

onBeforeUnmount(() => {
    clearLoadTimeout();
});
</script>

<template>
    <UModal
        v-model:open="isOpen"
        :title="document?.title || 'Dokumen Legalitas'"
        :description="document?.subtitle"
        :ui="{
            content: 'max-w-5xl max-h-[94dvh]',
            body: 'p-0 sm:p-0 overflow-hidden',
            footer: 'flex-wrap justify-end gap-2 p-4 sm:px-6',
        }"
    >
        <template #body>
            <div v-if="document">
                <div
                    v-if="!showFallback"
                    class="relative bg-charcoal-100"
                    :style="{
                        height: 'min(calc(94dvh - 170px), 860px)',
                        minHeight: '420px',
                    }"
                >
                    <div
                        v-if="isLoading"
                        class="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white/90"
                        role="status"
                        aria-live="polite"
                    >
                        <UIcon
                            name="i-lucide-loader-circle"
                            class="size-6 animate-spin text-orange-600"
                            aria-hidden="true"
                        />
                        <p class="text-sm font-medium text-charcoal-600">
                            Memuat dokumen...
                        </p>
                    </div>

                    <iframe
                        v-if="iframeSrc"
                        :key="document.id"
                        :src="iframeSrc"
                        :title="`Pratinjau PDF ${document.title}`"
                        class="size-full border-0"
                        @load="handleIframeLoad"
                        @error="handleIframeError"
                    />
                </div>

                <div v-else class="p-6 sm:p-8">
                    <div
                        class="flex items-start gap-3 border border-charcoal-200 bg-charcoal-50 p-4"
                    >
                        <UIcon
                            name="i-lucide-circle-exclamation-point"
                            class="mt-0.5 size-5 shrink-0 text-orange-600"
                            aria-hidden="true"
                        />
                        <div>
                            <p class="text-sm font-semibold text-navy-900">
                                Pratinjau dokumen tidak tersedia
                            </p>
                            <p
                                class="mt-1 text-sm leading-relaxed text-charcoal-600"
                            >
                                {{
                                    previewError ||
                                    "Dokumen tidak dapat ditampilkan saat ini."
                                }}
                                Ringkasan dokumen ditampilkan sebagai
                                alternatif.
                            </p>
                        </div>
                    </div>

                    <dl class="mt-6 grid gap-3 sm:grid-cols-2">
                        <div class="border border-charcoal-200 bg-white p-4">
                            <dt
                                class="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal-500"
                            >
                                {{ document.documentNumberLabel }}
                            </dt>
                            <dd
                                class="mt-1.5 break-words text-sm font-bold leading-snug text-navy-900"
                            >
                                {{ primaryValue }}
                            </dd>
                        </div>

                        <div class="border border-charcoal-200 bg-white p-4">
                            <dt
                                class="text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal-500"
                            >
                                Tanggal
                            </dt>
                            <dd
                                class="mt-1.5 text-sm font-bold leading-snug text-navy-900"
                            >
                                {{ document.issueDate }}
                            </dd>
                        </div>
                    </dl>

                    <p class="mt-5 text-sm leading-relaxed text-charcoal-600">
                        {{ document.description }}
                    </p>
                </div>
            </div>
        </template>

        <template #footer>
            <p
                v-if="downloadError"
                class="mr-auto text-xs font-medium text-orange-700"
            >
                {{ downloadError }}
            </p>

            <BaseButton variant="ghost" @click="closePreview">
                Tutup
            </BaseButton>

            <BaseButton
                v-if="previewPath"
                :href="previewPath"
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                icon="i-lucide-external-link"
            >
                Buka di Tab Baru
            </BaseButton>

            <BaseButton
                v-if="previewPath"
                variant="primary"
                icon="i-lucide-download"
                :loading="isDownloading"
                :disabled="isDownloading"
                @click="downloadDocument"
            >
                Unduh Dokumen
            </BaseButton>
        </template>
    </UModal>
</template>
