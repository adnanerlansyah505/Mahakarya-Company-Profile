<script setup lang="ts">
import { navItems } from "~/data/navigation";
import {
    scrollToHash,
    useActiveSection,
    useScrolled,
} from "~/composables/useLandingPage";

const { isScrolled } = useScrolled(8);
const { activeSection } = useActiveSection(
    navItems.map((item) => item.to.replace("#", "")),
);
const isMobileOpen = ref(false);
const route = useRoute();

function isActive(to: string) {
    return activeSection.value === to.replace("#", "");
}

async function handleNavClick(event: MouseEvent, to: string) {
    if (!to.startsWith("#")) {
        return;
    }

    if (route.path !== "/") {
        return;
    }

    event.preventDefault();
    isMobileOpen.value = false;
    await nextTick();
    scrollToHash(to);
    history.replaceState(null, "", to);
}

function closeMobile() {
    isMobileOpen.value = false;
}

watch(
    () => route.fullPath,
    () => {
        isMobileOpen.value = false;
    },
);

function handleKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
        isMobileOpen.value = false;
    }
}

onMounted(() => {
    window.addEventListener("keydown", handleKeydown);
});

onBeforeUnmount(() => {
    window.removeEventListener("keydown", handleKeydown);
});
</script>

<template>
    <header
        class="sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300"
        :class="
            isScrolled
                ? 'border-charcoal-200/80 bg-white/95 shadow-header backdrop-blur'
                : 'border-transparent bg-white/90 backdrop-blur'
        "
    >
        <AppContainer
            class="flex h-[72px] items-center justify-between gap-4 sm:h-20"
        >
            <a
                href="/#beranda"
                class="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                aria-label="PT Mahakarya Bangunan Nusantara, ke beranda"
                @click="handleNavClick($event, '#beranda')"
            >
                <BrandWordmark />
            </a>

            <nav
                class="hidden items-center gap-1 lg:flex"
                aria-label="Navigasi utama"
            >
                <a
                    v-for="item in navItems"
                    :key="item.to"
                    :href="item.to"
                    class="rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                    :class="
                        isActive(item.to)
                            ? 'text-orange-700'
                            : 'text-charcoal-700 hover:text-navy-900'
                    "
                    @click="handleNavClick($event, item.to)"
                >
                    {{ item.label }}
                </a>
            </nav>

            <div class="hidden lg:flex">
                <BaseButton
                    to="#kontak"
                    size="md"
                    trailing-icon="i-lucide-arrow-right"
                    @click="handleNavClick($event, '#kontak')"
                >
                    Konsultasikan Proyek
                </BaseButton>
            </div>

            <button
                type="button"
                class="inline-flex size-11 items-center justify-center rounded-md border border-charcoal-200 bg-white text-navy-900 transition-colors hover:bg-charcoal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 lg:hidden"
                :aria-expanded="isMobileOpen ? 'true' : 'false'"
                aria-controls="mobile-nav"
                aria-label="Buka menu navigasi"
                @click="isMobileOpen = !isMobileOpen"
            >
                <UIcon
                    :name="isMobileOpen ? 'i-lucide-x' : 'i-lucide-menu'"
                    class="size-5"
                />
            </button>
        </AppContainer>

        <div
            v-if="isMobileOpen"
            id="mobile-nav"
            class="border-t border-charcoal-200 bg-white lg:hidden"
        >
            <AppContainer class="py-4">
                <nav class="flex flex-col gap-1" aria-label="Navigasi mobile">
                    <a
                        v-for="item in navItems"
                        :key="item.to"
                        :href="item.to"
                        class="rounded-md px-3 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                        :class="
                            isActive(item.to)
                                ? 'bg-orange-50 text-orange-700'
                                : 'text-charcoal-700 hover:bg-charcoal-50 hover:text-navy-900'
                        "
                        @click="handleNavClick($event, item.to)"
                    >
                        {{ item.label }}
                    </a>
                </nav>

                <div class="mt-4 border-t border-charcoal-200 pt-4">
                    <BaseButton
                        to="#kontak"
                        block
                        trailing-icon="i-lucide-arrow-right"
                        @click="handleNavClick($event, '#kontak')"
                    >
                        Konsultasikan Proyek
                    </BaseButton>
                </div>
            </AppContainer>
        </div>
    </header>
</template>
