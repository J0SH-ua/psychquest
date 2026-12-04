<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import { inertia } from "@inertiajs/svelte";
  import { fade } from "svelte/transition";
  import { dark } from "@/../theme.js";

  const numberColor = (text) => {
    switch (text) {
      case "Active Officers":
        return "text-[#D9392B]";
      case "Sub-Organizations":
        return "text-[#F06336]";
      case "Events/Year":
        return "text-[#F79733]";
      case "Members":
        return "text-[#F79733]";
      default:
        return "text-black";
    }
  };
</script>

<Layout isActiveSub="About Us" isActive="About" underDevelopment="false">
  <aboutContents class=" flex flex-col w-full mt-1 xl:space-y-28 space-y-16">
    <hero
      data-sr="up"
      class="p-4 place-items-center bg-auto bg-center pb-14 sm:pb-36 xl:pb-40 lg:pb-36"
      style="background-image: url({img.gradient_bg}) "
    >
      <div
        class="container bg-gradient-to-r from-[#D9392B] via-[#F06336] to-[#FDA744]
                        bg-clip-text text-transparent font-extrabold text-[80px] sm:text-[150px] md:text-[250px]
                        xl:text-[350px] lg:text-[340px] tracking-[12px] leading-none text-center"
      >
        <h1>OCTA</h1>
      </div>

      <div
        class="flex flex-wrap sm:gap-6 gap-4 items-center justify-center text-xs md:text-[15px] mt-6 sm:max-w-md lg:max-w-max"
      >
        {#each data.org_numbers as { text, num }}
          <div
            class="whitespace-nowrap border-2 p-4 rounded-[28px] md:rounded-[28px] lg:rounded-[32px] bg-white border-[#D9392B] orange_shadow w-60
              sm:w-48 lg:w-56 sm:h-24 md:w-52"
          >
            <div
              class={"flex justify-center text-4xl lg:text-[45px] md:text-[40px] font-bold " +
                numberColor(text)}
            >
              {num}{text === "Active Members" || text === "Events/Year"
                ? "+"
                : ""}
            </div>
            <div class="flex justify-center mt-1">{text}</div>
          </div>
        {/each}
      </div>
    </hero>
    <missionVision
      data-sr="up"
      class="flex justify-center gap-6 md:gap-12 lg:gap-5 flex-wrap"
    >
      <vision
        class="border xl:px-32 lg:px-5 py-20 xl:py-28 sm:px-20 md:px-28
         border-black rounded-[30px] space-y-3
          lg:space-y-10
           shadow-unchanged dark:bg-[#1F1D26] dark:border-[#575757] dark:border-b-4 transition-all duration-500"
      >
        <h1
          class=" text-3xl sm:text-4xl lg:text-5xl flex justify-center
          font-bold gap-3 dark:text-white transition-colors duration-500"
        >
          Our <span class="text-[#F06336]">Vision</span>
        </h1>
        <p
          class="px-10 xl:px-0 text-center flex justify-center flex-wrap max-w-[300px] sm:max-w-[400px]
           xl:max-w-[420px] text-xs lg:text-sm leading-tight dark:text-white transition-colors duration-500"
        >
          To build a united and dynamic community of computing and technology
          innovators within the College of Computer Studies — empowering
          students to achieve academic excellence, demonstrate leadership, and
          create meaningful impact through collaboration and innovation.
        </p>
      </vision>

      <mission
        class="border xl:px-32 lg:px-5 py-20 xl:py-28 sm:px-20 border-black rounded-[30px] md:px-28
         space-y-3 lg:space-y-10 shadow-unchanged dark:bg-[#1F1D26]
          dark:border-[#575757] dark:border-b-4 transition-all duration-500"
      >
        <h1
          class="text-3xl sm:text-4xl lg:text-5xl flex justify-center font-bold gap-3 dark:text-white transition-colors duration-500"
        >
          Our<span class=" text-[#F06336]">Mission</span>
        </h1>
        <p
          class="px-10 xl:px-0 text-center flex justify-center flex-wrap max-w-[300px] sm:max-w-[400px]
           xl:max-w-[420px] text-xs lg:text-sm leading-tight dark:text-white transition-colors duration-500"
        >
          OCTA is established to promote academic and non-academic activities
          within the College of Computer Studies. It aims to foster a sense of
          unity among computing and technology aspirants and facilitate
          collaboration among students, faculty, and staff within the College.
        </p>
      </mission>
    </missionVision>

    <objective data-sr="up" class=" flex flex-col justify-center p-3">
      <div
        class="hidden group lg:h-[370px] xl:h-[500px] w-[90%] hover:w-full place-self-center border border-black px-20 py-10
        lg:flex flex-col gap-5 rounded-[30px]
         relative overflow-hidden transition-all duration-500 ease-in-out"
      >
        <img
          src={img.objectivesImage}
          alt="objective_bg"
          class="scale-[2.5] group-hover:scale-[1.30] transition-all duration-500 ease-in-out"
        />

        <div class="flex flex-col absolute gap-5">
          <h1 class="text-5xl flex justify-left font-bold gap-3 text-white">
            College <span class="text-[#F06336]">Objective</span>
          </h1>
          <p
            class="text-left flex justify-left flex-wrap max-w-[1000px] text-sm text-white"
          >
            The College of Computer Studies aims to develop globally competitive
            graduates equipped with knowledge skills, and values necessary for
            Information Technology Programs in undertaking instruction,
            research, extension, and production.
          </p>
        </div>
      </div>

      <div
        class="lg:hidden hover:h-[400px] h-[90px] w-[90%] hover:w-full place-self-center border border-black p-8
        flex flex-col gap-5 rounded-[30px]
         relative overflow-hidden transition-all duration-500 ease-in-out bg-cover justify-items-center"
        style="background-image: url({img.objectivesImage});"
      >
        <div class="flex flex-col gap-5">
          <h1 class="text-3xl flex justify-center font-bold gap-3 text-white">
            College <span class="text-[#F06336]">Objective</span>
          </h1>
          <p
            class="text-left flex place-self-center flex-wrap max-w-[200px] sm:max-w-[500px] text-md text-white"
          >
            The College of Computer Studies aims to develop globally competitive
            graduates equipped with knowledge skills, and values necessary for
            Information Technology Programs in undertaking instruction,
            research, extension, and production.
          </p>
        </div>
      </div>
    </objective>

    <bylaws data-sr="up" class="md:px-14 px-10">
      <div
        class="border-2 border-b-[8px] border-b-[#F06336] border-[#FB9D42]
         rounded-[30px] p-20 bg-[#FFF8F0] dark:bg-[#1F1D26] justify-between flex
         lg:flex-row flex-col
          place-items-center transition-colors duration-500"
      >
        <div class="flex flex-col gap-10">
          <h1
            class="md:text-6xl text-3xl md:text-left text-center flex md:justify-left
             font-bold gap-3 flex-col dark:text-white transition-colors duration-500"
          >
            Constitutions & <span class="text-[#F06336]">By-Laws</span>
          </h1>
          <p
            class="text-md sm:text-xl leading-tight sm:max-w-2xl lg:max-w-[400px] xl:max-w-2xl dark:text-white transition-colors duration-500"
          >
            Constitution and Bylaws of the Organization for Computing and
            Technology Advancement (OCTA) – The College of Computer Studies
            Supreme Student Council
          </p>
          <div
            class="flex sm:flex-row flex-col place-items-center md:place-items-start gap-5 lg:gap-2"
          >
            <a use:inertia href="#previewOCTA">
              <span
                class="cursor-pointer shadow text-[10px] lg:text-sm bg-[#F06336] dark:bg-[#ED7735] border hover:border-[#D9392B] text-white rounded-[40px]
           py-2.5 px-4 font-semibold lg:px-7 max-lg:mb-10 transition-colors duration-300 dark:hover:bg-white hover:bg-white hover:text-[#D9392B]"
                >Preview OCTA
              </span>
            </a>
            <a use:inertia href="#previewALGO">
              <span
                class="cursor-pointer shadow text-[10px] lg:text-sm bg-[#F06336] dark:bg-[#ED7735] border hover:border-[#D9392B] text-white rounded-[40px]
           py-2.5 px-4 font-semibold lg:px-7 max-lg:mb-10 transition-colors duration-300 dark:hover:bg-white hover:bg-white hover:text-[#D9392B]"
                >Preview ALGO
              </span>
            </a>
            <a use:inertia href="#previewBSIT">
              <span
                class="cursor-pointer shadow text-[10px] lg:text-sm bg-[#F06336] dark:bg-[#ED7735] border hover:border-[#D9392B] text-white rounded-[40px]
           py-2.5 px-4 font-semibold lg:px-7 max-lg:mb-10 transition-colors duration-300 dark:hover:bg-white hover:bg-white hover:text-[#D9392B]"
                >Preview BSIT
              </span>
            </a>
          </div>
        </div>

        <div class="size-[200px] xl:size-[300px]">
          <img
            src={img.bylawsFolder}
            alt="bylawsImage"
            class=" sm:block sm:size-80 sm:scale-110 sm:mt-0 mt-10 lg:scale-[1.50] xl:scale-125"
          />
        </div>
      </div>
    </bylaws>
  </aboutContents>
</Layout>
