<script>
  import { onMount } from "svelte";
  import Nav from "@/Components/Nav.svelte";
  import Footer from "@/Components/Footer.svelte";
  import { dark } from "@/../theme.js";
  import { initScrollReveal } from "../../scrollReveal.js";

  export let isActive = "";
  export let isActiveSub = "";
  export let underDevelopment = "";

  let mainContent;

  onMount(() => {
    return initScrollReveal(mainContent);
  });
</script>

<div class:dark={$dark} class="scroll-smooth">
  <Nav {isActive} {isActiveSub} />
  <main
    bind:this={mainContent}
    class="flex flex-grow pt-20 pb-24 justify-center dark:bg-[#16161B] bg-white transition-colors duration-500"
  >
    <slot />
  </main>
  <div
    class="{underDevelopment === 'true'
      ? 'visible'
      : 'hidden'} dark:bg-[#16161B] bg-white transition-colors duration-500"
  >
    <h1
      class="w-full md:text-center font-bold text-black dark:text-white
          transition-colors duration-500 flex justify-center pb-24 text-lg sm:text-4xl lg:text-5xl xl:text-7xl"
      class:drop_shadow-orange={$dark}
    >
      <span
        class="text-[#D84315] dark:text-[#ED7735] transition-colors duration-500"
      >
        Under-</span
      > Development See you soon!
    </h1>
  </div>
  <Footer />
</div>
