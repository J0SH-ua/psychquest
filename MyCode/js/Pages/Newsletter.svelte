<script>
  import Layout from "@/Components/Layout.svelte";
  import Card from "@/Card-Components-NewsLetter/LatestArticleCard.svelte";
  import CategoryCard from "@/Card-Components-NewsLetter/ExploreByCategoryCard.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import { dark } from "@/../theme.js";
  import { inertia, router } from "@inertiajs/svelte";
  import {
    Past_card,
    Category_Card,
    Latest_Card,
  } from "@/Card-Components-NewsLetter/ArrayObjectDatas.js";

  let currentState = "false";

  let activeCategory = "News";

  const categories = ["Upcoming Event", "News", "Event", "Project"];

  $: filteredCards = Category_Card.filter(
    (card) => card.badge === activeCategory,
  );

  $: isProject = activeCategory === "Project";
</script>

<Layout isActive="Newsletter" underDevelopment={currentState}>
  <div class={currentState === "true" ? "hidden" : "visible"}>
    <div class="px-6 md:px-12 lg:px-16 overflow-hidden" data-sr="up">
      <a
        href="/newsletter/ccs-hackathon-2025"
        use:inertia
        class="flex flex-col py-[1rem] mb-[6rem] lg:py-[6rem] justify-center gap-4 lg:gap-14 lg:flex-row cursor-pointer"
      >
        <div>
          <img src={img.CCSEvents} alt="Logo" class="w-[1580px] h-auto" />
        </div>

        <div class="flex flex-col gap-4 lg:gap-8 pt-2 xl:pt-6">
          <div class="flex text-sm xl:text-lg items-center gap-4 xl:gap-8">
            <span
              class="bg-[#8A38F5] text-white px-6 py-1 rounded-full text-md"
            >
              Upcoming Event
            </span>

            <span class="text-[#74767E]"> November 16, 2025 </span>
          </div>

          <h2 class="text-4xl xl:text-5xl font-bold text-[#343235]">
            CCS Hackathon 2025
          </h2>

          <span class="text-[#8C8B8D] text-md">
            The College of Computer Studies (CCS) proudly presents its annual
            Hackathon, a 24-hour coding and innovation challenge designed to
            ignite creativity and collaboration among students.
          </span>

          <span class="text-[#8C8B8D] flex items-center">
            <img src={img.juan} alt="" class="max-w-[2rem] mr-2" />
            By <span class="font-semibold">Juan Dela Cruz</span>
          </span>
        </div>
      </a>

      <div class=" flex items-center gap-8">
        <h2 class="text-3xl md:text-[42px] font-bold">
          Latest <span class="text-[#F06336]">Articles</span>
        </h2>
        <div class="flex-grow border-t border-[#343235]"></div>
      </div>
      <p class="text-[#74767E] pb-10 mt-1">
        Stay updated with the most recent announcements, events, and
        achievements
      </p>

      <div
        class="flex justify-center items-center flex-wrap gap-10 pb-16"
        data-sr-group
        data-sr="up"
        data-sr-stagger="110"
      >
        {#each Latest_Card as card, i (i)}
          <div data-sr-item>
            <Card
              image={card.image}
              title={card.title}
              date={card.date}
              badge={card.badge}
              size={card.size}
              description={card.description}
              descriptionResize={card.descriptionResize}
              changeButton={card.changeButton}
              shadow={card.shadow}
              route={card.route}
            />
          </div>
        {/each}
      </div>

      <div class="flex flex-col pt-16" data-sr="left">
        <div class="flex-grow border-t border-[rgb(52,50,53)] pb-8"></div>
        <div class="flex justify-between flex-wrap items-center">
          <div>
            <h2 class="text-3xl md:text-[42px] font-bold">
              Explore by <span class="text-[#F06336]">Category</span>
            </h2>
            <p class="text-[#74767E] mt-1">
              Discover how our community codes, creates, and connects
            </p>
          </div>
          <div
            class="flex flex-wrap border border-[#343235] rounded-full py-2 px-5 gap-0 overflow-hidden mt-4 lg:gap-2 text-sm lg:text-md"
          >
            {#each categories as cat}
              <button
                on:click={() => (activeCategory = cat)}
                class="px-4 py-1 text-md font-medium border rounded-full transition
      {activeCategory === cat
                  ? 'bg-[#F06336] text-white border-[#F06336]'
                  : 'text-[#343235] border-white hover:bg-[#F06336] hover:text-white'}"
              >
                {cat}
              </button>
            {/each}
          </div>
        </div>
      </div>

      <div class="flex justify-center py-2 pt-8" data-sr="right">
        <div
          class="grid grid-cols-1 sm:grid-cols-2 sm:gap-3"
          data-sr-group
          data-sr="right"
          data-sr-stagger="90"
        >
          {#each filteredCards as card, i (i)}
            <div data-sr-item>
              <CategoryCard
                image={card.image}
                title={card.title}
                date={card.date}
                badge={card.badge}
                description={card.description}
              />
            </div>
          {/each}
        </div>
        {#if isProject}
          <div class="flex justify-center py-10">
            <img src={img.zzz} alt="" class="w-full" />
          </div>
        {/if}
      </div>

      <div class="flex-grow border-t border-[#343235] pb-8"></div>
      <div class="py-32" data-sr="up">
        <div
          class="bg-[#343235] flex flex-col xl:flex-row items-center justify-center xl:justify-between text-center xl:text-left px-5 xl:px-32 py-16 rounded-xl gap-8"
        >
          <div class="xl:max-w-[38rem]">
            <div
              class="font-bold text-white text-3xl md:text-[42px] leading-tight pb-4 xl:pb-8"
            >
              Are you <span class="text-[#F06336]">passionate</span> about writing?
            </div>

            <div class="text-white text-lg pb-2 xl:pb-4">
              We’re looking for creative storytellers and writers to contribute
              to the OCTA Newsletter. Share your voice, ideas, and stories with
              the community!
            </div>

            <button
              class="px-9 py-2 rounded-full mb-4 text-white bg-[#F06336] cursor-pointer text-lg"
            >
              Apply now
            </button>
          </div>

          <img
            src={img.Vector33}
            alt="Vector illustration"
            class="w-full max-w-[420px] h-auto object-contain"
          />
        </div>
      </div>

      <div class="" data-sr="left">
        <div class="flex flex-wrap items-center gap-8">
          <div class="text-3xl md:text-[42px] font-bold">
            Past <span class="text-[#F06336]">Highlights</span>
          </div>
          <div class="flex flex-grow border-t border-[#343235]"></div>
        </div>
        <div class="text-[#74767E] mt-1">
          See and travel back to memory lane and venture the past news
        </div>
        <div class="flex justify-center items-center">
          <div
            class="grid xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 gap-x-6 gap-y-6 xl:gap-x-6 xl:gap-y-6 2xl:gap-x-16 2xl:gap-y-12 py-8"
            data-sr-group
            data-sr="up"
            data-sr-stagger="90"
          >
            {#each Past_card as card, i (i)}
              <div data-sr-item>
                <Card
                  image={card.image}
                  title={card.title}
                  date={card.date}
                  badge={card.badge}
                  description={card.description}
                  size={card.size}
                  titleResize={card.titleResize}
                  dateResize={card.dateResize}
                  padding={card.padding}
                  shadow={card.shadow}
                  changeButton={card.changeButton}
                  descriptionResize={card.descriptionResize}
                  imgResize={card.imgResize}
                />
              </div>
            {/each}
          </div>
        </div>
        <div class="flex justify-center items-center">
          <div
            class="border border-[#F06336] rounded-full text-lg bg-[#F06336] text-white font-medium px-7 py-2 cursor-pointer hover:bg-white hover:text-[#F06336] transition"
          >
            See more
          </div>
        </div>
      </div>

      <div class="py-32" data-sr="right">
        <div class="border-4 border-black rounded-xl">
          <div
            class="flex flex-col xl:flex-row xl:justify-evenly text-center xl:text-start items-center py-12 px-2 md:px-16 md:py-24"
          >
            <div
              class="text-3xl md:text-[40px] font-bold text-[#343235] leading-[1.2] xl:leading-normal pb-4 max-w-3xl"
            >
              OCTA offers exclusive updates on events, projects, and
              opportunities.
            </div>
            <div class="text-[#343235] font-semibold text-lg">
              Subscribe to our newsletter so you never miss an <br /> update.

              <div
                class="flex items-center border border-black rounded-xl overflow-hidden font-normal text-lg mt-6"
              >
                <input
                  type="email"
                  placeholder="Your email"
                  class="flex-grow px-3 py-4 placehorder-[#95979D] outline-none"
                />
                <button
                  class="bg-black text-white px-3 py-4 mx-1 my-1 rounded-xl"
                >
                  <img src={img.arrow} alt="arrow" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div></Layout
>
