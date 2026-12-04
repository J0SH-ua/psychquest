    <script>
    export let image;
    export let title;
    export let date;
    export let description;
    export let badge;
    export let size = "";
    export let titleResize = "";
    export let dateResize = "";
    export let shadow = "";
    export let changeButton = "";
    export let descriptionResize = "";
    export let imgResize = "";
    export let route = "";

    import { inertia, router } from "@inertiajs/svelte";

    </script>

    <div
    class="bg-white rounded-2xl shadow-md overflow-hidden border border-[#343235] flex flex-col group {shadow} {size}"
    >
    <div class="relative overflow-hidden">
    <a href="{route}" alt="" use:inertia>
        <img
        src={image}
        alt={title}
        class="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110 cursor-pointer {imgResize}"
        />
        </a>
        {#if badge}
        <span
            class="absolute top-3 right-3 bg-[#8A38F5] text-white text-sm font-medium px-4 py-1 rounded-2xl shadow-md {changeButton}"
        >
            {badge}
        </span>
        {/if}
    </div>

    <div class="p-6 flex flex-col gap-3 bg-white rounded-t-3xl -mt-8 relative">
        
        <h3
        class="text-2xl font-bold text-[#343235] transition group-hover:opacity-70 {titleResize}"
        >
        {title}
        </h3>

        <span
        class="border border-[#343235] text-[#616161] px-3 font-semibold rounded-full text-sm w-fit {dateResize}"
        >
        {date}
        </span>

        {#if description && description.trim()}
        <p class="text-[#74767E] text-sm {descriptionResize}">
            {description}
        </p>
        {/if}
        
    </div>
    </div>