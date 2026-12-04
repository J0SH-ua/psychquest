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
  export let DarkOrgLogo = "";
  export let OrgFbLink = "";
  export let OrgEmail = "";
  export let OrgCharacter = "";
  export let OrgTeam = "";
  export let OrgIntro = "";
  export let TeamImage = "";

  let isDown = false;
  let isTransparent = false;

  let currentState = "false";
  let currentYear = new Date().getFullYear();
  let academicYear = `${currentYear} - ${currentYear + 1}`;
</script>

<Layout {isActiveSub} {isActive} underDevelopment={currentState}>
  <mainContents
    class="flex flex-col w-full xl:space-y-28 space-y-20 overflow-hidden {currentState ===
    'true'
      ? 'hidden'
      : 'visible'}"
  >
    <heroSection
      data-sr="up"
      class="relative flex flex-col sm:flex-row items-center bg-center justify-center bg-cover w-full h-fit py-10 sm:py-32 lg:py-20 xl:py-28 lg:gap-x-20"
      style={`background-image: url(${$dark ? img.darkBg : img.new_bg}) `}
    >
      <leftSide
        class="grid gap-5 text-center lg:text-left lg:scale-90 xl:scale-100"
      >
        <orgType class="text-[10px] lg:text-xs text-[#74767E]">
          <p>
            <span
              class="border rounded-[15px] border-[#74767E] p-2 dark:border-white dark:text-white transition-colors duration-500"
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

    <joinTeam
      data-sr="left"
      class="flex dark:text-white transition-colors duration-500"
    >
      <img
        src={img[TeamImage]}
        alt="{OrgTitle} Team Image"
        class="sm:translate-x-10"
      />
    </joinTeam>

    <information
      data-sr="up"
      class="flex flex-col sm:flex-row justify-center lg:gap-4 sm:gap-2 gap-10 sm:scale-[.85] md:scale-100 lg:scale-75 xl:scale-100"
    >
      <leftSide class="grid sm:gap-2 lg:gap-5 gap-8 text-center">
        <orgLogo>
          <div
            class="size:72 sm:justify-normal
            sm:size-64 lg:size-96 place-self-center border-solid border-black dark:border-[#575757] border-2 rounded-[30px] py-2
             lg:px-5 dark:bg-[#402C17] transition-all duration-500"
          >
            <div
              class="size-72 lg:size-96 dark:scale-[1.22] -translate-y-1 lg:-translate-x-5 dark:-translate-x-[0.5px] transition-all duration-1000 ease-in-out"
            >
              <img
                class="sm:size-64 lg:size-auto dark:text-white hover:rotate-[25deg] transition-all duration-500"
                src={$dark ? img[DarkOrgLogo] : img[OrgLogo]}
                alt={$dark ? OrgTitle + " Dark Logo" : OrgTitle + " Logo"}
              />
            </div>
          </div>
        </orgLogo>
        <orgEmail
          ><p class="font-semibold lg:text-3xl sm:text-sm text-white">
            <span
              class=" bg-[#F06436] border-solid border-black dark:border-[#575757] border-2 sm:rounded-[18px] rounded-[25px] lg:rounded-[30px]
               py-5 lg:py-12 px-[70px] sm:px-[60px] sm:py-5 lg:px-[55px] transition-all duration-300"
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
                  : 'visible'}  border-solid border-black dark:border-[#575757] transition-all duration-500 border-2 rounded-[30px] bg-[#FB9D42]
                   text-white text-sm lg:text-xl font-semibold max-w-md px-5 py-8 lg:py-12 leading-tight"
              >
                {OrgIntro}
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

              <a
                target="_blank"
                href={isActiveSub === "Software Development"
                  ? "https://github.com/OCTA-SDA"
                  : OrgFbLink}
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
                      {isActiveSub === 'Software Development'
                    ? 'after:bg-[#343235]'
                    : 'after:bg-[#0866FF]'} 
                       after:transition-all
                       after:duration-500
                       group-hover:after:w-96
                       group-hover:after:h-96"
                ></span>

                <svg
                  class=" {isActiveSub === 'Software Development'
                    ? 'hidden'
                    : 'visible'} z-10 group-hover:text-white text-transparent transition-all duration-500 size-12 lg:size-auto"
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

                <svg
                  class=" {isActiveSub === 'Software Development'
                    ? 'visible'
                    : 'hidden'} z-10 text-white text-transparent transition-all duration-500 lg:scale-150 scale-110 size-12 lg:size-auto"
                  width="54"
                  height="85"
                  viewBox="0 0 96 110"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M21.6361 21.0533C20.3826 17.8545 20.4327 14.1993 20.9893 10.8551C24.8197 12.0061 28.4177 13.822 31.6187 16.2199C33.0226 17.2929 34.8627 17.6389 36.5775 17.1224C40.9769 15.8029 45.5471 15.1406 50.14 15.157C54.9584 15.157 59.5361 15.8589 63.6926 17.1174C65.4073 17.6389 67.2474 17.2879 68.6463 16.2149C71.8458 13.8175 75.4421 12.0016 79.2707 10.8501C79.8273 14.1943 79.8724 17.8494 78.6289 21.0433C77.8769 22.9686 78.2529 25.1848 79.6718 26.7591C83.3019 30.7853 85.2373 35.4131 85.2373 40.2264C85.2373 50.8258 75.3599 61.2196 59.496 64.3833C55.525 65.1755 53.9757 70.1744 57.0141 73.0373C58.9645 74.8724 60.1678 77.4596 60.1678 80.3375V95.3792C60.1678 96.709 60.6961 97.9843 61.6363 98.9246C62.5766 99.8649 63.8519 100.393 65.1817 100.393C66.5115 100.393 67.7868 99.8649 68.7271 98.9246C69.6673 97.9843 70.1956 96.709 70.1956 95.3792V80.3375C70.1956 77.4796 69.5939 74.7621 68.521 72.3003C83.6479 67.0507 95.265 55.233 95.265 40.2264C95.265 33.4727 92.8383 27.2655 88.8122 22.0661C89.8651 17.9547 89.7698 13.8133 89.3687 10.6345C89.0127 7.78657 88.5163 4.05624 86.5108 1.83007C83.5275 -1.47408 78.5888 0.471308 75.0791 1.66963C71.3124 2.93924 67.7298 4.70099 64.4246 6.90914C59.7571 5.71622 54.9575 5.11817 50.14 5.12921C45.1562 5.12921 40.3479 5.75595 35.8454 6.91415C32.5402 4.706 28.9577 2.94425 25.1909 1.67464C21.6812 0.471309 16.7375 -1.47408 13.7542 1.83007C11.7086 4.09635 11.2824 7.53086 10.9164 10.4489L10.8913 10.6395C10.4902 13.8233 10.4 17.9698 11.4529 22.0862C7.44176 27.2806 5.01504 33.4777 5.01504 40.2264C5.01504 55.228 16.6322 67.0507 31.7591 72.3003C30.6661 74.8043 30.0962 77.5052 30.0845 80.2373L29.2421 80.4077C25.6472 80.9041 23.3458 80.4579 21.7815 79.796C17.9709 78.1816 16.0055 74.1153 13.6088 71.0067C12.1147 69.0763 9.93868 66.6647 6.59943 65.5516C5.97457 65.3435 5.31486 65.2606 4.65795 65.3075C4.00103 65.3544 3.35979 65.5302 2.77083 65.8249C1.58137 66.4201 0.677064 67.4634 0.256858 68.7254C-0.163348 69.9873 -0.0650365 71.3645 0.530165 72.554C1.12537 73.7434 2.1687 74.6477 3.43065 75.0679C6.2284 76.0005 8.16376 80.7938 9.93868 82.9197C11.8089 85.1659 14.2957 87.5124 17.8606 89.0266C21.2801 90.4806 25.2962 90.9971 30.0845 90.4105V95.3792C30.0845 96.709 30.6127 97.9843 31.553 98.9246C32.4933 99.8649 33.7686 100.393 35.0984 100.393C36.4281 100.393 37.7034 99.8649 38.6437 98.9246C39.584 97.9843 40.1123 96.709 40.1123 95.3792V80.3375C40.1123 77.4596 41.3156 74.8724 43.266 73.0373C46.3094 70.1694 44.7551 65.1755 40.7841 64.3833C24.9152 61.2196 15.0428 50.8258 15.0428 40.2264C15.0428 35.4231 16.9732 30.7953 20.5982 26.7692C22.0171 25.1948 22.3882 22.9787 21.6361 21.0533Z"
                    fill="currentColor"
                    stroke="white"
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
              class="absolute place-self-center size-80 sm:size-48 lg:size-80 translate-y-32
               sm:peer-hover:translate-y-[100px] peer-hover:translate-y-[130px] lg:peer-hover:translate-y-[130px] sm:peer-hover:translate-x-2 peer-hover:translate-x-4 lg:peer-hover:translate-x-4 peer-hover:scale-[1.4] transition-transform duration-500 ease-in-out
                {isActiveSub !== 'Software Development' ? 'scale-110' : ''}"
            />
          </rightSide>
        </bottom>
      </rightSide>
    </information>

    <extraInfo
      data-sr="up"
      class=" scale-90 xl:scale-100 {isActiveSub === 'Software Development'
        ? 'visible'
        : 'hidden'} flex justify-center"
    >
      <container class="flex gap-5 flex-wrap justify-center max-w-5xl">
        <div class="flex flex-col gap-7">
          <h1
            class="font-bold max-w-xs leading-[0.9] mt-8 flex flex-col justify-center sm:justify-left"
          >
            <span class="text-[#5D5D5D] text-[55px]">BE PART OF</span>
            <span
              class="bg-gradient-to-r from-[#D9392B] via-[#F06336] to-[#FDA744] bg-clip-text text-transparent
            text-[150px]">SDA</span
            >
          </h1>
          <a
            use:inertia
            href="#applyNow"
            class="flex justify-center sm:justify-start"
          >
            <span
              class=" cursor-pointer shadow text-sm bg-[#F06336] dark:bg-[#ED7735] border hover:border-[#D9392B] text-white rounded-[40px]
           py-2.5 px-14 md:px-9 max-md:mb-10 transition-colors duration-300 dark:hover:bg-white hover:bg-white hover:text-[#D9392B]"
              >Apply Now
            </span>
          </a>
        </div>

        {#each data.sdaTeams as { color, pic, title, description }}
          <div
            class=" transition-colors duration-500 dark:bg-[#1F1D26] overflow-hidden group relative px-5 py-2 border-2 border-solid rounded-[40px] flex flex-col justify-center items-center"
            style="border-color:{color}"
          >
            <div class="place-items-center">
              <img class="scale-125 size-64" src={pic} alt="{title} Logo" />
            </div>
            <p
              class=" font-bold opacity-100 top-1 text-2xl -translate-y-5 group-hover:scale-150
           group-hover:-translate-y-56 group-hover:-translate-x-9 group-hover:opacity-0 transition-all ease-in-out duration-[400ms]"
              style="color:{color}"
            >
              {title}
            </p>

            <span
              class=" 
                       after:content-['']
                       after:absolute
                       after:left-1/2
                       after:-translate-x-1/2
                       after:translate-y-28
                       after:-bottom-0
                       after:h-28
                       after:w-28
                       after:bg-[var(--after-bg)]
                       after:rounded-[1000px]
                       after:transition-all
                       after:duration-500
                       group-hover:after:w-[500px]
                       group-hover:after:h-[500px]"
              style="--after-bg: {color}"
            ></span>

            <div class="absolute text-white top-7 flex flex-col gap-6">
              <h1
                class="font-bold opacity-0 text-2xl translate-y-56 group-hover:text-4xl
                      max-w-[185px] text-left group-hover:translate-y-0 group-hover:opacity-100 transition-all ease-in-out duration-500
                     "
              >
                {title}
              </h1>
              <p
                class=" leading-tight font-semibold text-sm max-w-[210px] translate-y-96 group-hover:translate-y-0 transition-all ease-in-out duration-500"
              >
                {description}
              </p>
            </div>
          </div>
        {/each}
      </container>
    </extraInfo>

    <team data-sr="up" class="flex flex-col space-y-10">
      <teamHeader class=" text-center font-bold lg:space-y-5 space-y-2">
        <h1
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
        {#each data[OrgTeam] as { name, unders }}
          {#each unders as { name, teams }}
            {#if name === isActiveSub}
              {#if teams}
                {#each teams as { position, name, profile, subteam }, index}
                  <div
                    class="grid {index % 2 !== 0
                      ? 'bg-white dark:bg-[#2B2A38]'
                      : 'bg-[#FFF8F0] dark:bg-[#1F1D26]'}  border-y-2 md:border-2 border-black dark:border-[#575757] transition-all duration-300 w-full h-auto py-12 mt-28"
                  >
                    <div
                      class="grid grid-cols-1 lg:grid-cols-3 place- text-center tracking-wide mb-8 gap-x-52"
                    >
                      <div></div>
                      <h1
                        class="text-2xl md:text-[30px] lg:text-[30px] font-bold dark:text-white transition-all duration-500"
                      >
                        {name === "LEADERS" ? "Team" : ""}
                        <span class="text-[#D9392B]">{name}</span>
                        {name === "LEADERS" ? "" : "Team"}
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
                      {#if subteam}
                        {#each subteam as { position, name, profile }}
                          <div
                            data-sr-item
                            class="group bg-white border-2 border-black dark:border-[#575757] dark:bg-[#1F1D26] dark:border-4 rounded-[15px] w-[270px] h-[280px] bottom_shadow p-4 grid gap-y-8 transition-all duration-500"
                          >
                            <div class="flex justify-between">
                              <div
                                class=" w-36 h-4 bg-[#D9D9D9] border border-black rounded-[15px]"
                              ></div>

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
                                    <rect
                                      width="148.275"
                                      height="146.494"
                                      fill="#F2874B"
                                    />
                                  </g>
                                </svg>
                                <img class="relative" src={profile} alt="" />
                              </div>
                              <div
                                class="text-[#D9392B] font-semibold text-center text-[10px] mt-2"
                              >
                                {position}
                              </div>
                              <div
                                class="grid grid-rows-2 place-items-center gap-1"
                              >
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
                      {/if}
                    </div>
                  </div>
                {/each}
              {/if}
            {/if}
          {/each}
        {/each}
      </team-Name>
    </team>

    <otherOrgs data-sr="up" class="">
      <orgHeader class=" text-center font-bold space-y-5 mb-16 justify-center">
        <h1
          class="text-xl sm:text-2xl lg:text-4xl dark:text-white transition-colors duration-500"
        >
          Explore the <span class="text-[#F06336]">{OrgType} Committees</span>
        </h1>
        <p
          class="text-black lg:text-sm text-[10px] dark:text-white transition-colors
          duration-500 sm:max-w-max text-center max-w-64 place-self-center"
        >
          Discover how our committees shape student life and foster growth
          beyond the classroom
        </p>
      </orgHeader>

      <orgImages
        data-sr-group
        data-sr="up"
        data-sr-stagger="110"
        class="relative flex justify-center place-self-center lg:gap-x-6 gap-x-4 flex-wrap lg:flex-wrap xl:flex-nowrap lg:max-w-[766px] max-w-[367px] sm:max-w-[495px] md:max-w-max md:flex-nowrap"
      >
        {#each data.committeeChars as { orgType, under }, index}
          {#each under as { orgName, charImage, link }}
            {#if orgType === OrgType}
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
                      class="uppercase text-[120px] lg:text-[220px]
                      {index === 0
                        ? orgName !== under[1].orgName &&
                          orgName !== under[3].orgName
                          ? 'xl:-translate-x-[1250px] lg:-translate-x-[1280px]  -translate-x-[690px]'
                          : orgName === under[3].orgName
                            ? '-translate-x-[380px] lg:-translate-x-[690px]  '
                            : '-translate-x-[150px] lg:-translate-x-[290px]  '
                        : index === 1
                          ? orgName === under[0].orgName
                            ? 'xl:translate-x-50 lg:-translate-x-36 -translate-x-20'
                            : orgName === under[1].orgName
                              ? 'xl:-translate-x-[780px] -translate-x-[430px] lg:-translate-x-[750px]'
                              : 'xl:-translate-x-[1285px] -translate-x-[695px] lg:-translate-x-[1260px]'
                          : index === 2
                            ? orgName === under[0].orgName
                              ? 'xl:-translate-x-[1440px] -translate-x-[800px] lg:-translate-x-[1430px]'
                              : orgName === under[1].orgName
                                ? 'xl:-translate-x-[1045px] -translate-x-[595px] lg:-translate-x-[1020px]'
                                : 'xl:-translate-x-[90px] -translate-x-[50px] lg:-translate-x-[70px]'
                            : orgName === under[0].orgName
                              ? 'xl:-translate-x-[540px] -translate-x-[300px] lg:-translate-x-[550px]'
                              : orgName === under[1].orgName
                                ? 'xl:-translate-x-[900px] -translate-x-[510px] lg:-translate-x-[920px]'
                                : orgName === under[2].orgName
                                  ? 'xl:-translate-x-[935px] -translate-x-[520px] lg:-translate-x-[930px]'
                                  : orgName === under[3].orgName
                                    ? 'xl:-translate-x-[570px] lg:-translate-x-[560px] -translate-x-[310px]'
                                    : 'xl:-translate-x-[650px] -translate-x-[370px] lg:-translate-x-[670px]'}"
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
                    <img
                      class="skew-x-[11deg] dark:text-white transition-colors duration-500"
                      src={charImage}
                      alt="{orgName} characterImage"
                    />
                  </div>
                  <p
                    class="skew-x-[11deg] text-xs lg:text-xl text-white z-10 font-bold absolute bottom-0.5 lg:translate-y-16 translate-y-10 tracking-widest
              transition-all ease-in-out duration-300 group-hover:-translate-y-2 lg:group-hover:-translate-y-8 flex text-center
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
            {/if}
          {/each}
        {/each}
      </orgImages>
    </otherOrgs>
  </mainContents>
</Layout>
