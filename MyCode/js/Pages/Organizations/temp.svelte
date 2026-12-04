<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import { fade } from "svelte/transition";
  import {dark} from "@/../theme.js";


  let isDown1 = false;
  let isDown2 = false;
  let isDown3 = false;
  let isDown4 = false;

  
</script>

<Layout isActiveSub="OCTA" isActive="Organizations">
  <about-contents
    class="  flex flex-col w-full space-y-24 xl:space-y-64 mt-1 overflow-hidden"
  >
   

    <!-- ORGANIZATIONS -->
    <organizations class="grid gap-16 place-items-center tracking-wide">
      <h1
        class="text-2xl md:text-[35px] lg:text-[40px] font-bold text-center sm:text-3xl"
      >
        The <span class="text-[#D9392B]">Sub-Organizations</span>
      </h1>

      <div
        class="container flex max-md:flex-col justify-center gap-28 items-center"
      >
        {#each data.Org as { logo, text, acronym, mean }}
          <div
            class="group overflow-hidden container grid grid-rows-2 place-items-center bg-white w-[300px] lg:w-[500px] md:w[490px] pb-3 h-[240px] lg:h-[320px] md:h-[315px] border-2 border-black rounded-[40px] bottom_shadow"
          >
            <div
              class="items-center size-[200px] lg:size-[260px] md:size-[230px]
               group-hover:size-[75px] md:group-hover:size-[95px] lg:group-hover:size-[105px]
                mt-32 group-hover:-mt-8 md:group-hover:-mt-14 lg:group-hover:-mt-11 transition-all duration-700"
            >
              <img src={logo} alt="Logo" />
            </div>
            <div
              class="mt-[500px] group-hover:mt-2 md:group-hover:-mt-3 lg:group-hover:-mt-4 text-justify transition-all duration-700"
            >
              <div class="border-t-2 border-black w-full"></div>
              <div class="px-5">
                <div
                  class="font-bold text-lg md:text-2xl lg:text-3xl mt:2 md:mt-3 lg:mt-4"
                >
                  {acronym}
                </div>
                <div
                  class="lg:mt-5 md:mt-3 mt- font-bold text-[#D9392B] text-[11px] md:text-[12px] lg:text-[14px]"
                >
                  {mean}
                </div>
                <div
                  class=" md:mt-3 lg:mt-4 mt-2 text-[10px] md:text-[12px] lg:text-sm pb-10"
                >
                  {text}
                </div>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </organizations>

    <!-- TEAM -->
    <section class=" flex flex-col space-y-16">
      <team-octa class="grid gap-12 place-items-center">
        <div class="grid place-items-center tracking-wide text-center">
          <h1 class="text-3xl md:text-[35px] lg:text-[40px] font-bold">
            Meet our <span class="text-[#D9392B]">Team</span>
          </h1>
          <p
            class="font-bold mt-4 text-xs md:text-sm lg:text-lg text-wrap px-16 lg:text-nowrap lg:px-0"
          >
            The amazing humans who make OCTA absolutely epic!
          </p>
        </div>

        <div
          class="grid bg-[#FFF8F0] border-y-2 md:border-2 border-black w-full h-auto py-12"
        >
          <div
            class="grid grid-cols-1 lg:grid-cols-3 place-items-center tracking-wide mb-8 gap-x-52"
          >
            <div></div>
            <h1
              class="text-2xl md:text-[30px] lg:text-[35px] lg:text-nowrap font-bold mb-5"
            >
              <span class="text-[#D9392B]">OCTA</span> Officers
            </h1>
            <div class="relative hidden">
              <!--inline-block-->
              <button
                on:click={() => (
                  (isDown1 = !isDown1),
                  (isDown2 = false),
                  (isDown3 = false),
                  (isDown4 = false)
                )}
                class="bg-white border-2 border-black rounded-[10px] w-52 h-9 text-lg font-bold text-left pl-3"
              >
                Academic Year:
              </button>

              {#if isDown1}
                <div
                  class="absolute left-0 mt-2 w-52 bg-white border-2 border-black rounded-[20px] shadow-lg z-50"
                  transition:fade={{ duration: 300 }}
                >
                  <ul class="flex flex-col p-4 gap-2">
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2024 - 2025
                    </li>
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2025 - 2026
                    </li>
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2026 - 2027
                    </li>
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2027 - 2028
                    </li>
                  </ul>
                </div>
              {/if}
            </div>
          </div>

          <div
            class=" flex flex-wrap justify-center gap-x-7 gap-y-16
                    "
          >
          
            {#each data.teamOcta as { position, name, profile, email }}
              <div
                class=" bg-white border-2 border-black rounded-[40px] w-[255px] h-[300px] bottom_shadow flex flex-shrink-0"
              >
                <div
                  class="container grid grid-rows-2 place-items-center p-5 mt-4"
                >
                  <div class="size-[110px]">
                    <img src={profile} alt="" />
                  </div>
                  <div class="grid grid-rows-2 place-items-center gap-1 mt-5">
                    <div class="font-bold whitespace-nowrap text-[16px]">
                      {name}
                    </div>
                    <div
                      class="text-[#D9392B] font-semibold text-center text-[12.9px]"
                    >
                      {position}
                    </div>
                  </div>
                  <div class="text-xs">
                    {email}
                  </div>
                </div>
              </div>
            {/each}
          </div>
        </div>
      </team-octa>

      <team-Algo>
        <div
          class=" grid bg-white border-y-2 md:border-2 border-black w-full h-auto py-12"
        >
          <div
            class="grid grid-cols-1 lg:grid-cols-3 place-items-center tracking-wide mb-8 gap-x-52"
          >
            <div></div>
            <h1
              class="text-2xl md:text-[30px] lg:text-[35px] lg:text-nowrap font-bold mb-5"
            >
              <span class="text-[#D9392B]">ALGO</span> Officers
            </h1>
            <div class="relative hidden">
              <!--inline-block-->
              <button
                on:click={() => (
                  (isDown2 = !isDown2),
                  (isDown1 = false),
                  (isDown3 = false),
                  (isDown4 = false)
                )}
                class="bg-white border-2 border-black rounded-[10px] w-52 h-9 text-lg font-bold text-left pl-3"
              >
                Academic Year:
              </button>

              {#if isDown2}
                <div
                  class="absolute left-0 mt-2 w-52 bg-white border-2 border-black rounded-[20px] shadow-lg z-50"
                  transition:fade={{ duration: 300 }}
                >
                  <ul class="flex flex-col p-4 gap-2">
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2024 - 2025
                    </li>
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2025 - 2026
                    </li>
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2026 - 2027
                    </li>
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2027 - 2028
                    </li>
                  </ul>
                </div>
              {/if}
            </div>
          </div>

          <div
            class=" flex flex-wrap justify-center gap-x-7 gap-y-16
                    "
          >
            {#each data.teamAlgo as { position, name, profile, email }}
              <div
                class=" bg-white border-2 border-black rounded-[40px] w-[255px] h-[300px] bottom_shadow flex flex-shrink-0"
              >
                <div
                  class="container grid grid-rows-2 place-items-center p-5 mt-4"
                >
                  <div class="size-[110px]">
                    <img src={profile} alt="" />
                  </div>
                  <div class="grid grid-rows-2 place-items-center gap-1 mt-5">
                    <div class="font-bold whitespace-nowrap text-[16px]">
                      {name}
                    </div>
                    <div
                      class="text-[#D9392B] font-semibold text-center text-[14.9px]"
                    >
                      {position}
                    </div>
                  </div>
                  <div class="text-xs">
                    {email}
                  </div>
                </div>
              </div>
            {/each}
          </div>
        </div>
      </team-Algo>

      <team-Bsit>
        <div
          class=" grid bg-[#FFF8F0] border-y-2 md:border-2 border-black w-full h-auto py-12"
        >
          <div
            class="grid grid-cols-1 lg:grid-cols-3 place-items-center tracking-wide mb-8 gap-x-52"
          >
            <div></div>
            <h1
              class="text-2xl md:text-[30px] lg:text-[35px] lg:text-nowrap font-bold mb-5"
            >
              <span class="text-[#D9392B]">BSIT</span> Officers
            </h1>
            <div class="relative hidden">
              <!--inline-block-->
              <button
                on:click={() => (
                  (isDown3 = !isDown3),
                  (isDown2 = false),
                  (isDown1 = false),
                  (isDown4 = false)
                )}
                class="bg-white border-2 border-black rounded-[10px] w-52 h-9 text-lg font-bold text-left pl-3"
              >
                Academic Year:
              </button>

              {#if isDown3}
                <div
                  class="absolute left-0 mt-2 w-52 bg-white border-2 border-black rounded-[20px] shadow-lg z-50"
                  transition:fade={{ duration: 300 }}
                >
                  <ul class="flex flex-col p-4 gap-2">
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2024 - 2025
                    </li>
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2025 - 2026
                    </li>
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2026 - 2027
                    </li>
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2027 - 2028
                    </li>
                  </ul>
                </div>
              {/if}
            </div>
          </div>

          <div
            class=" flex flex-wrap justify-center gap-x-7 gap-y-16
                    "
          >
            {#each data.teamBsit as { position, name, profile, email }}
              <div
                class=" bg-white border-2 border-black rounded-[40px] w-[255px] h-[300px] bottom_shadow flex flex-shrink-0"
              >
                <div
                  class="container grid grid-rows-2 place-items-center p-5 mt-4"
                >
                  <div class="size-[110px]">
                    <img src={profile} alt="" />
                  </div>
                  <div class="grid grid-rows-2 place-items-center gap-1 mt-5">
                    <div class="font-bold whitespace-nowrap text-[16px]">
                      {name}
                    </div>
                    <div
                      class="text-[#D9392B] font-semibold text-center text-[14.9px]"
                    >
                      {position}
                    </div>
                  </div>
                  <div class="text-xs">
                    {email}
                  </div>
                </div>
              </div>
            {/each}
          </div>
        </div>
      </team-Bsit>

      <team-faculty>
        <div
          class=" grid bg-white border-y-2 md:border-2 border-black w-full h-auto py-12"
        >
          <div
            class=" grid grid-cols-1 lg:grid-cols-3 place-items-center tracking-wide mb-8 gap-x-52"
          >
            <div></div>
            <h1
              class="text-3xl md:text-[35px] lg:text-[40px] lg:text-nowrap font-bold text-[#D9392B] mb-5"
            >
              Faculty Members
            </h1>
            <div class="relative hidden">
              <!--inline-block-->
              <button
                on:click={() => (
                  (isDown4 = !isDown4),
                  (isDown2 = false),
                  (isDown3 = false),
                  (isDown1 = false)
                )}
                class="bg-white border-2 border-black rounded-[10px] w-52 h-9 text-lg font-bold text-left pl-3"
              >
                Academic Year:
              </button>

              {#if isDown4}
                <div
                  class="absolute left-0 mt-2 w-52 bg-white border-2 border-black rounded-[20px] shadow-lg z-50"
                  transition:fade={{ duration: 300 }}
                >
                  <ul class="flex flex-col p-4 gap-2">
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2024 - 2025
                    </li>
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2025 - 2026
                    </li>
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2026 - 2027
                    </li>
                    <li class="hover:bg-gray-200 cursor-pointer rounded px-2">
                      2027 - 2028
                    </li>
                  </ul>
                </div>
              {/if}
            </div>
          </div>

          <div
            class=" flex flex-wrap justify-center gap-x-7 gap-y-16
                    "
          >
            {#each data.teamFaculty as { position, name, profile, email }}
              <div
                class=" bg-white border-2 border-black rounded-[40px] w-[320px] md:w-[400px] h-[295px] bottom_shadow flex flex-shrink-0"
              >
                <div
                  class="container grid grid-rows-3 place-items-center md:p-5 mt-4"
                >
                  <div class="mt-5 md:mt-0 size-[105px] md:size-[110px]">
                    <img src={profile} alt="" />
                  </div>
                  <div class="grid grid-rows-2 place-items-center gap-1 mt-20">
                    <div class="font-bold whitespace-nowrap text-lg">
                      {name}
                    </div>
                    <div
                      class="text-[#D9392B] font-semibold text-center text-xs px-12"
                    >
                      {position}
                    </div>
                    <div class="text-xs">
                      {email}
                    </div>
                  </div>
                </div>
              </div>
            {/each}
          </div>
        </div>
      </team-faculty>
    </section>

    <div
    class="absolute inset-0 -z-[999] bg-gradient-to-b from-[#402C20]/95 to-[#302522]/95 opacity-0 dark:opacity-100 transition-opacity duration-500
    shadow-adjusted rounded-s-[30px]"
  ></div>
  </about-contents>
</Layout>
