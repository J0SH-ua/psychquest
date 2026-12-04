<script>
  import * as img from "@/../imagedata.js";
  import * as data from "@/../datas.js";
  import { inertia } from "@inertiajs/svelte";
  import { dark } from "@/../theme.js";
  import Layout from "@/Components/Layout.svelte";
  import { fade, fly } from "svelte/transition";
  import { Tooltip } from "bootstrap";

  export let isActive = "";
  export let isActiveSub = "";

  // Main Elements

  export let OrgType = "";
  export let OrgTitle = "";
  export let OrgAcronym = "";
  export let OrgTagline = "";
  export let OrgHero = "";
  export let OrgLogo = "";
  export let OrgLogo_dark = "";
  export let OrgFbLink = "";
  export let OrgEmail = "";
  export let OrgCharacter = "";
  export let OrgTeam = "";
  export let OrgProgram = "";

  let isDown = false;
  let isTransparent = false;

  let currentYear = new Date().getFullYear();
  let academicYear = `${currentYear} - ${currentYear + 1}`;
</script>

<Layout {isActiveSub} {isActive} underDevelopment="false">
  <mainContents
    class="flex flex-col w-full xl:space-y-28 space-y-20 overflow-hidden"
  >
    <heroSection
      data-sr="up"
      class=" relative flex flex-col sm:flex-row items-center bg-center justify-center bg-cover w-full h-fit py-10 sm:py-32 lg:py-20 xl:py-28 lg:gap-x-20"
      style={`background-image: url(${$dark ? img.darkBg : img.new_bg}) `}
    >
      <leftSide
        class="grid gap-5 text-center lg:text-left lg:scale-90 xl:scale-100"
      >
        <orgType class="text-[10px] lg:text-xs text-[#74767E]">
          <p>
            <span
              class=" border rounded-[15px] border-[#74767E] p-2 dark:border-white dark:text-white transition-colors duration-500"
              >{OrgType}</span
            >
          </p>
        </orgType>

        <orgTitle
          class="bg-gradient-to-r from-[#D9392B] via-[#F06336] to-[#FDA744] bg-clip-text text-transparent font-bold
          text-3xl lg:text-4xl transition-colors duration-500 text-center lg:text-left place-self-center lg:place-self-auto"
        >
          <h1
            class="lg:max-w-lg max-w-[300px] sm:max-w-[364px] md:max-w-[422px]"
          >
            {OrgTitle}
          </h1>
        </orgTitle>

        <tagLine
          class="text-[#74767E] dark:text-[#FAA577] transition-colors duration-500"
        >
          <p
            class="text-xs lg:text-xl lg:max-w-2xl sm:max-w-md max-w-xs px-12 lg:px-0"
          >
            {OrgTagline}
          </p>
        </tagLine>
        <a use:inertia href="#applyNow">
          <span
            class="cursor-pointer shadow text-[10px] lg:text-sm bg-[#F06336] dark:bg-[#ED7735] border hover:border-[#D9392B] text-white rounded-[40px]
           py-2.5 px-4 font-semibold lg:px-9 max-lg:mb-10 transition-colors duration-300 dark:hover:bg-white hover:bg-white hover:text-[#D9392B]"
            >Apply Now
          </span>
        </a>
      </leftSide>

      <rightSide class="lg:scale-90 xl:scale-100">
        <orgImage
          ><img
            class="size-[270px] lg:size-[450px] sm:size-[330px] dark:text-white"
            src={img[OrgHero]}
            alt={OrgTitle + " Logo"}
          /></orgImage
        >
      </rightSide>
    </heroSection>

    <information
      data-sr="up"
      class="flex flex-col sm:flex-row justify-center lg:gap-4 sm:gap-2 gap-10 sm:scale-[.85] md:scale-100 lg:scale-75 xl:scale-100"
    >
      <leftSide class="grid sm:gap-2 lg:gap-5 gap-8 text-center">
        <orgLogo>
          <div
            class="size-72 {OrgType === 'Mother Organization'
              ? 'sm:size-52'
              : ''} sm:justify-normal
            sm:size-60 lg:size-auto place-self-center border-solid border-black dark:border-[#575757] border-2 rounded-[30px] py-2
             lg:px-5 dark:bg-[#402C17] transition-all duration-500"
          >
            <img
              class="size-72 {OrgType === 'Mother Organization'
                ? 'sm:size-52'
                : ''}
               sm:size-60 lg:size-auto dark:text-white hover:rotate-[25deg] transition-all duration-500 {OrgLogo_dark ===
              'dark_mother_logo'
                ? 'xl:size-[405px] '
                : ''}"
              src={$dark ? img[OrgLogo_dark] : img[OrgLogo]}
              alt={$dark ? OrgTitle + " Dark Logo" : OrgTitle + " Logo"}
            />
          </div>
        </orgLogo>
        <orgEmail
          ><p class="font-semibold lg:text-2xl sm:text-sm text-white">
            <span
              class="
              bg-[#F06436] border-solid border-black dark:border-[#575757] border-2 sm:rounded-[18px] rounded-[25px] lg:rounded-[30px]
               py-5 lg:py-8 px-[55px] sm:px-[40px] sm:py-4 lg:px-[107px] transition-all duration-300
               {OrgType === 'Mother Organization' ? 'md:px-[31px]' : ''}"
            >
              {OrgEmail}
            </span>
          </p>
        </orgEmail>
      </leftSide>
      <rightSide
        class="flex flex-col lg:gap-4 gap-2 max-w-[290px] sm:max-w-md lg:max-w-max place-self-center lg:place-self-auto"
      >
        <top
          class="flex flex-col items-center border-solid border-black dark:border-[#575757]
          dark:bg-[#1F1D26] border-2 rounded-[25px] lg:rounded-[30px] p-4 lg:p-10 transition-all duration-500"
        >
          <h1
            class="text-[#FB9D42] font-bold text-md lg:text-[40px] lg:max-w-[700px] sm:max-w-[300px] text-center leading-tight"
          >
            {OrgTitle}
          </h1>
        </top>
        <bottom class="flex flex-col sm:flex-row gap-4 sm:gap-2">
          <leftSide class="flex flex-col lg:gap-4 gap-2">
            <top>
              <p
                class="{OrgAcronym === 'OCTA'
                  ? 'hidden'
                  : 'visible'} border-solid border-black dark:border-[#575757] transition-all duration-500 border-2 rounded-[30px] bg-[#FB9D42]
                   text-white text-sm lg:text-xl font-semibold max-w-md px-5 py-8 lg:py-12 leading-tight"
              >
                A sub-organization of the Bachelor of Science in {OrgProgram}
                under OCTA, College of Computer Studies, <br />
                LSPU – San Pablo City Campus
              </p>

              <p
                class="{OrgAcronym === 'OCTA'
                  ? 'visible'
                  : 'hidden'} border-solid transition-all duration-500 dark:border-[#575757] border-black border-2 rounded-[30px] bg-[#FB9D42]
                   text-white text-sm lg:text-xl font-semibold max-w-md px-5 py-8 lg:py-12 leading-tight"
              >
                The Student Council of the College of Computer Studies, LSPU –
                San Pablo City Campus
              </p>
            </top>

            <bottom class="flex lg:gap-4 gap-2 justify-center">
              <p
                class="cursor-pointer overflow-hidden group flex relative border-solid transition-all duration-500 dark:border-[#575757]
                 dark:bg-[#1F1D26] border-black border-2 rounded-[20px] lg:rounded-[30px] text-[#D9392B] py-5 px-11 lg:py-14 lg:px-16 font-bold
                 text-sm sm:text-xs lg:text-2xl place-items-center text-nowrap"
              >
                <span
                  class="group-hover:-translate-x-5 lg:group-hover:-translate-x-10
                   transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)]"
                  >Get in Touch</span
                >

                <span
                  class="absolute group-hover:translate-x-20 sm:group-hover:translate-x-16 lg:group-hover:translate-x-28 ease-[cubic-bezier(.34,1.56,.64,1)]
                   sm:translate-x-32 translate-x-36 lg:translate-x-52 bg-[#D9392B] p-2 lg:p-5 border-2 rounded-[16px] lg:rounded-[30px] transition-all duration-300"
                >
                  <svg
                    class="lg:size-8 size-5"
                    width="43"
                    height="33"
                    viewBox="0 0 43 33"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M23.4721 0.879358C24.037 0.316305 24.8029 0 25.6016 0C26.4002 0 27.1662 0.316305 27.731 0.879358L41.2848 14.3947C41.8495 14.9579 42.1667 15.7217 42.1667 16.5181C42.1667 17.3145 41.8495 18.0783 41.2848 18.6415L27.731 32.1569C27.163 32.704 26.4021 33.0067 25.6124 32.9999C24.8227 32.993 24.0673 32.6772 23.5088 32.1203C22.9504 31.5635 22.6336 30.8102 22.6268 30.0227C22.6199 29.2352 22.9235 28.4765 23.4721 27.9101L31.6255 19.5215H3.01195C2.21313 19.5215 1.44703 19.2051 0.88218 18.6419C0.31733 18.0786 0 17.3147 0 16.5181C0 15.7216 0.31733 14.9576 0.88218 14.3944C1.44703 13.8312 2.21313 13.5147 3.01195 13.5147H31.6255L23.4721 5.12619C22.9075 4.56296 22.5903 3.79917 22.5903 3.00277C22.5903 2.20637 22.9075 1.44258 23.4721 0.879358Z"
                      fill="white"
                    />
                  </svg>
                </span>
              </p>

              <!--algo link -> https://web.facebook.com/profile.php?id=61565533234421 -->

              <a
                target="_blank"
                href={OrgFbLink}
                on:mouseenter={() => {
                  isTransparent = !isTransparent;
                }}
                on:mouseleave={() => {
                  isTransparent = !isTransparent;
                }}
                class="overflow-hidden group relative cursor-pointer border-black transition-all
                duration-300 dark:border-[#575757] border-2 rounded-[20px] lg:rounded-[30px] bg-[#D9392B] px-5 lg:px-12 flex items-center"
              >
                <span
                  class=" 
                       after:content-['']
                       after:absolute
                       after:left-1/2
                       after:-translate-x-1/2
                       after:translate-y-20
                       after:-bottom-0
                       after:h-20
                       after:w-20
                       after:rounded-[1000px]
                       after:bg-[#0866FF]
                       after:transition-all
                       after:duration-500
                       group-hover:after:w-96
                       group-hover:after:h-96"
                ></span>
                <svg
                  class="z-10 group-hover:text-white text-transparent transition-all duration-500 size-12 lg:size-auto"
                  width="54"
                  height="85"
                  viewBox="0 -9 54 110"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M53.9917 0H39.2667C32.7578 0 26.5155 2.58563 21.9131 7.18809C17.3106 11.7905 14.725 18.0328 14.725 24.5417V39.2667H0V58.9H14.725V98.1667H34.3583V58.9H49.0833L53.9917 39.2667H34.3583V24.5417C34.3583 23.2399 34.8755 21.9914 35.796 21.071C36.7164 20.1505 37.9649 19.6333 39.2667 19.6333H53.9917V0Z"
                    fill="currentColor"
                    stroke="white"
                    stroke-width={isTransparent ? 0 : 6}
                    stroke-linecap="round"
                  />
                </svg>
              </a>
            </bottom>
          </leftSide>
          <rightSide
            class="group bg-cover overflow-hidden flex flex-col gap-4 border-solid border-black transition-all duration-300 dark:border-[#575757]
             border-2 rounded-[40px] sm:rounded-[30px] px-[85px] relative h-80 sm:h-auto"
            style="background-image: url({img.application_bg});"
          >
            <a
              use:inertia
              href="#applyNow"
              class="peer flex justify-center mt-5 lg:mt-[28px] relative"
            >
              <span
                class="cursor-pointer shadow text-xs lg:text-sm bg-[#F06336] dark:bg-[#ED7735] border hover:border-[#D9392B] text-white rounded-[40px]
           lg:py-2.5 py-2 px-4 sm:text-nowrap lg:px-9 lg:mb-10 transition-colors duration-300 dark:hover:bg-white hover:bg-white hover:text-[#D9392B] font-semibold"
                >Apply Now
              </span>
            </a>
            <img
              src={img[OrgCharacter]}
              alt="anime Logo"
              translate-y-20
              class="absolute place-self-center size-80 sm:size-48 lg:size-80 translate-y-20
               sm:peer-hover:translate-y-[100px] peer-hover:translate-y-[130px] lg:peer-hover:translate-y-[130px] sm:peer-hover:translate-x-2 peer-hover:translate-x-4 lg:peer-hover:translate-x-4 peer-hover:scale-[1.4] transition-transform duration-500 ease-in-out"
            />
          </rightSide>
        </bottom>
      </rightSide>
    </information>

    <team data-sr="up" class="flex flex-col space-y-10">
      <teamHeader class=" text-center font-bold lg:space-y-5 space-y-2"
        ><h1
          class="text-3xl lg:text-4xl dark:text-white transition-all duration-500"
        >
          Meet our <span class="text-[#F06336]">Team</span>
        </h1>
        <p
          class="px-5 text-black text-xs lg:text-sm dark:text-white transition-all duration-500"
        >
          The amazing humans that make OCTA absolutely epic!
        </p>
      </teamHeader>

      <!-- to do: academic year function -->
      <team-Name class="lg:space-y-20 space-y-14">
        <div class="relative flex flex-col place-self-center">
          <div
            class="flex gap-5 flex-wrap justify-center max-w-[300px] sm:max-w-max"
          >
            <div
              class="px-2 bg-white border-2 border-black dark:border-[#575757] dark:bg-[#1F1D26]
               dark:text-white transition-all duration-500 rounded-[10px] h-9 text-lg font-bold text-center
            place-self-center"
            >
              <p>{academicYear}</p>
            </div>
            <div>
              <button
                on:click={() => (isDown = !isDown)}
                class="bg-white border-2 border-black dark:border-[#575757] dark:bg-[#1F1D26] dark:text-white transition-all duration-500 rounded-[10px]
                 w-52 h-9 text-lg font-bold text-left pl-3 flex justify-between"
              >
                Academic Year:
                <svg
                  class="text-black dark:text-white flex mt-2 mr-3 {isDown ===
                  true
                    ? 'rotate-180 '
                    : ''} transition-transform duration-300"
                  width="15"
                  height="10"
                  viewBox="0 0 18 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.5 8.5L9 1.5L16.5 8.5"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    class={isDown ? "text-[#D9392B] dark:text-[#ED7735] " : ""}
                  />
                </svg>
              </button>

              {#if isDown}
                <div
                  class="flex justify-center"
                  transition:fly={{ y: -10, duration: 300 }}
                >
                  <div
                    class="absolute mt-2 w-52 bg-white dark:border-[#575757] dark:bg-[#1F1D26] transition-colors duration-500 border-2 border-black rounded-[20px] shadow-lg z-50"
                    transition:fade={{ duration: 300 }}
                  >
                    <ul class="flex flex-col p-4 gap-2">
                      <button
                        on:click={() => (academicYear = "2024 - 2025")}
                        class="text-left dark:hover:bg-[#2A2733] hover:bg-gray-200 cursor-pointer rounded px-2 dark:text-white transition-colors duration-500"
                      >
                        2024 - 2025
                      </button>
                      <button
                        on:click={() => (academicYear = "2025 - 2026")}
                        class="text-left dark:hover:bg-[#2A2733] hover:bg-gray-200 cursor-pointer rounded px-2 dark:text-white transition-colors duration-500"
                      >
                        2025 - 2026
                      </button>
                      <button
                        on:click={() => (academicYear = "2026 - 2027")}
                        class="text-left dark:hover:bg-[#2A2733] hover:bg-gray-200 cursor-pointer rounded px-2 dark:text-white transition-colors duration-500"
                      >
                        2026 - 2027
                      </button>
                      <button
                        on:click={() => (academicYear = "2027 - 2028")}
                        class="text-left dark:hover:bg-[#2A2733] hover:bg-gray-200 cursor-pointer rounded px-2 dark:text-white transition-colors duration-500"
                      >
                        2027 - 2028
                      </button>
                    </ul>
                  </div>
                </div>
              {/if}
            </div>
          </div>
        </div>

        <div
          class=" grid bg-[#FFF8F0] dark:bg-[#1F1D26] border-y-2 lg:border-2 border-black dark:border-[#575757] transition-all duration-300 w-full h-auto py-12"
        >
          <div
            class="grid grid-cols-1 lg:grid-cols-3 place- text-center tracking-wide mb-8 gap-x-52"
          >
            <div></div>
            <h1
              class="text-2xl text-[30px] lg:text-[30px] lg:text-nowrap font-bold dark:text-white transition-all duration-500"
            >
              <span class="text-[#D9392B]">{OrgAcronym}</span> Officers
            </h1>
          </div>

          <div
            data-sr-group
            data-sr="up"
            data-sr-stagger="90"
            data-sr-early="true"
            class=" flex flex-wrap justify-center gap-x-16 gap-y-16
                    "
          >
            {#each data[OrgTeam] as { position, name, profile, email }}
              <div
                data-sr-item
                class="group bg-white border-2 border-black dark:border-[#575757] dark:bg-[#1F1D26] dark:border-4 rounded-[15px] w-[270px] h-[280px] bottom_shadow p-4 grid gap-y-8 transition-all duration-500"
              >
                <div class="flex justify-between">
                  <div
                    class=" w-36 h-4 bg-[#D9D9D9] border border-black rounded-[15px]"
                  ></div>

                  <!-- fix shadow  -->
                  <div class="flex gap-2">
                    <div
                      class="relative w-4 h-4 bg-[#FFAE5D] border border-black rounded-[15px]"
                    ></div>

                    <div
                      class="relative w-4 h-4 bg-[#F2874B] border border-black rounded-[15px]"
                    ></div>

                    <div
                      class="relative w-4 h-4 bg-[#F06336] border border-black rounded-[15px]"
                    ></div>
                  </div>
                </div>

                <div
                  class="container grid place-items-center gap-y-2 dark:text-white transition-colors duration-500"
                >
                  <div class="size-[110px]">
                    <svg
                      class="absolute scale-110"
                      width="110"
                      height="110"
                      viewBox="0 0 147 147"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <mask
                        id="mask0_7683_17698"
                        style="mask-type:alpha"
                        maskUnits="userSpaceOnUse"
                        x="0"
                        y="0"
                        width="147"
                        height="147"
                      >
                        <path
                          d="M103.604 0H42.8903L0 42.8903V103.604L42.8903 146.494H103.604L146.494 103.604V42.8903"
                          fill="#F2874B"
                        />
                      </mask>
                      <g mask="url(#mask0_7683_17698)">
                        <rect width="148.275" height="146.494" fill="#F2874B" />
                      </g>
                    </svg>

                    <img class="relative" src={profile} alt="" />
                  </div>
                  <div
                    class="text-[#D9392B] font-semibold text-center text-[10px] mt-2"
                  >
                    {position}
                  </div>
                  <div class="grid grid-rows-2 place-items-center gap-1">
                    <div
                      class="font-bold whitespace-nowrap text-lg relative text-wrap text-center"
                    >
                      <span
                        class="
                       after:content-['']
                       after:absolute
                       after:left-1/2
                       after:-translate-x-1/2
                       after:-bottom-1
                       after:h-[2px]
                       after:w-0
                     after:bg-[#D9392B]
                       after:transition-all
                       after:duration-300
                       group-hover:after:w-full">{name}</span
                      >
                    </div>
                  </div>
                </div>
              </div>
            {/each}
          </div>
        </div>
      </team-Name>
    </team>

    <otherOrgs data-sr="up" class={OrgAcronym === "OCTA" ? "hidden" : ""}>
      <orgHeader class=" text-center font-bold space-y-5 mb-16 justify-center">
        <h1
          class="text-3xl lg:text-4xl dark:text-white transition-colors duration-500"
        >
          Explore the <span class="text-[#F06336]">Sub-Organizations</span>
        </h1>
        <p
          class="text-black lg:text-sm text-xs dark:text-white transition-colors
          duration-500 sm:max-w-max text-center max-w-64 place-self-center"
        >
          Discover how our committees shape student life and foster growth
          beyond the classroom
        </p>
      </orgHeader>

      <orgImages
        data-sr-group
        data-sr="up"
        data-sr-stagger="120"
        class="relative flex justify-center lg:gap-x-6 gap-x-4"
      >
        {#each data.orgChars as { orgName, charImage, link }}
          <div
            data-sr-item
            class=" w-28 h-[250px] lg:w-60 lg:h-[550px] lg:mt-20 flex place-self-center mt-14"
          >
            <a
              href={link}
              use:inertia
              class="group overflow-hidden cursor-pointer w-full h-full rounded-[17px] lg:rounded-[32px] border-red-500 border-2 -skew-x-12 dark:bg-[#1F1D26] transition-colors duration-500 bg-white flex items-center justify-center"
            >
              <svg
                overflow="visible"
                viewBox="0 0 700 300"
                class="w-[420px] h-[420px] rotate-[-90deg] translate-x-[30px] -translate-y-[10px] lg:translate-x-[75px] lg:-translate-y-[68px] -skew-x-[10deg]"
              >
                <defs>
                  <linearGradient
                    id="algoStroke"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stop-color="#F06336" />
                    <stop offset="100%" stop-color="#FFAE5D" />
                  </linearGradient>
                </defs>

                <text
                  class="text-[120px] lg:text-[220px] {orgName === 'BSIT'
                    ? 'lg:translate-x-[50px] translate-x-[30px]'
                    : ''}"
                  x="50%"
                  y="50%"
                  text-anchor="middle"
                  dominant-baseline="middle"
                  font-size="220"
                  font-weight="700"
                  fill="none"
                  stroke="url(#algoStroke)"
                  stroke-width="4"
                  letter-spacing="4"
                >
                  {orgName}
                </text>
              </svg>

              <div
                class="absolute lg:size-[380px] size-[180px] translate-x-[42px] lg:translate-x-[92px] -translate-y-[30px] lg:-translate-y-[70px]
                group-hover:translate-x-[55px] lg:group-hover:translate-x-[120px] group-hover:-translate-y-[15px] lg:group-hover:-translate-y-[35px]
                 group-hover:scale-[1.2] ease-in-out transition-transform duration-300"
              >
                <img class="skew-x-[11deg]" src={charImage} alt="" />
              </div>
              <p
                class="skew-x-[11deg] text-sm lg:text-xl text-white z-10 font-bold absolute bottom-0.5 lg:translate-y-10 translate-y-7 tracking-widest
              transition-all ease-in-out duration-300 group-hover:-translate-y-2 lg:group-hover:-translate-y-8
              "
              >
                {orgName}
              </p>

              <div
                class="org_orange_shadow border w-full h-96 absolute translate-y-[710px] lg:translate-y-[900px]
              group-hover:translate-y-[570px] lg:group-hover:translate-y-[600px] ease-in-out transition-transform duration-300"
              ></div>
              <div
                class="org_orange_shadow2 border w-full h-96 absolute translate-y-[710px] lg:translate-y-[900px]
              group-hover:translate-y-[515px] lg:group-hover:translate-y-[680px] ease-in-out transition-transform duration-300"
              ></div>
            </a>
          </div>
        {/each}
      </orgImages>
    </otherOrgs>
  </mainContents>
</Layout>
