<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import { dark } from "@/../theme.js";

  let hoveredIndex = null;
</script>

<Layout isActive="Resource Hub" underDevelopment="false">
  <div class="overflow-hidden">
    <!-- Hero Section -->
    <div
      data-sr="up"
      class="bg-cover justify-center pt-4 items-center px-5 text-[#343235] max-md:bg-center"
      style={`background-image: url(${img.dark_octagon_bg}); `}
    >
      <div class="text-center text-black font-sans mt-16 mb-20 pt-2">
        <div
          class="flex flex-wrap lg:flex-nowrap gap-1 justify-center mb-4 lg:mt-5 mt-10"
        >
          <p class=" text-6xl font-bold text-[#F06336]">Resource</p>
          <p class=" text-6xl font-bold text-[#343235] dark:text-white">Hub</p>
        </div>

        <p
          class="px-4 text-[#74767E] text-lg lg:text-xl w-[90%] md:w-[38%] mx-auto max-md:mt-8"
        >
          Whether you're applying for a committee, renting a locker, or learning
          something new, it all starts here.
        </p>

        <div
          class="flex flex-wrap lg:flex-nowrap gap-2 justify-center mb-4 mt-40 pt-5"
        >
          <p class=" text-5xl font-bold text-[#343235] dark:text-white">
            Join the
          </p>
          <p class=" text-5xl font-bold text-[#F06336]">Committees</p>
          <p class=" text-5xl font-bold text-[#343235] dark:text-white">
            that Make a Difference
          </p>
        </div>
        <p class="px-4 text-[#74767E] text-md mx-auto">
          Be part of the teams that lead, create, and inspire. Download the
          forms and start your application today.
        </p>
        <div
          class="flex flex-wrap lg:flex-nowrap gap-2 justify-center w-full mt-4"
        >
          <button
            class="bg-[#F06336] text-white text-md rounded-3xl px-8 py-2 justify-center w-fit items-center flex gap-2 border-2 border-[#F06336] hover:bg-white hover:text-[#F06336] transition-all duration-500"
          >
            <img src={img.download} alt="download" />
            Download Director Form
          </button>
          <button
            class="bg-[#F06336] text-white text-md rounded-3xl px-8 py-2 justify-center w-fit items-center flex gap-2 border-2 border-[#F06336] hover:bg-white hover:text-[#F06336] transition-all duration-500"
          >
            <img src={img.download} alt="download" />
            Download Committee Form
          </button>
        </div>
      </div>
    </div>

    <!-- Steps -->
    <div
      data-sr-group
      data-sr="left"
      data-sr-stagger="100"
      class="w-full grid grid-flow-col grid-rows-10 lg:grid-rows-5 lg:grid-cols-2 gap-5 lg:px-16 px-8"
    >
      {#each data.ResourceHub as { image, title, description }, index}
        <div
          data-sr-item
          class="group border border-[#343235] rounded-2xl p-2 px-4 flex items-center gap-2 w-full cursor-pointer relative overflow-hidden"
        >
          <div
            class="flex flex-row items-center rounded-full font-bold gap-8 w-full"
          >
            <div
              class="p-4 bg-[#F8F8F8] rounded-xl dark:bg-[#999999] transition-all duration-500 transform group-hover:-translate-y-full group-hover:opacity-0"
            >
              <img src={image} alt="stepimgs" />
            </div>
            <div class="flex flex-col w-full">
              <div
                class="flex flex-col transition-all duration-500 transform group-hover:-translate-y-full group-hover:opacity-0"
              >
                <div class="max-md:text-sm text-[#74767E] font-bold">
                  {#if index === 9}
                    Need Further Assistance?
                  {:else}
                    Step {index + 1}:
                  {/if}
                </div>
                <div class="text-base md:text-lg dark:text-white">
                  {title}
                </div>
              </div>
              <!-- hover-->
              <div
                class="absolute inset-0 p-4 flex max-md:text-sm text-[#74767E] items-center bg-inherit transform translate-y-96 transition-transform duration-500 ease-in-out group-hover:translate-y-0 dark:text-white"
              >
                {description}
              </div>
            </div>
          </div>
        </div>
      {/each}
    </div>

    <!-- Student Handbook -->
    <div
      data-sr="right"
      class="mt-20 lg:mt-40 bg-cover h-96 grid grid-cols-1 xl:grid-cols-2 items-center xl:border-y-2 lg:border-black lg:px-[20] max-md:flex max:md:justify-center max-md:flex-wrap"
      style={`background-image: url(${img.handbook_bg}); `}
    >
      <div
        class="flex flex-col text-white gap-y-3 xl:gap-y-6 xl:pl-[24%] max-xl:items-center max-xl:text-center max-xl:mt-10"
      >
        <div class="text-sm">LSPU Student Handbook</div>
        <div class="text-4xl font-bold max-xl:px-10">
          Your guide to campus life
        </div>
        <div class="text-base w-[55%]">
          Access all university policies, student rights, and essential
          information, everything you need to thrive.
        </div>
        <button
          class="bg-white text-[#1B2855] hover:shadow-none text-md font-bold rounded-3xl px-8 py-2 mt-3 mb-10 w-fit justify-center items-center flex gap-2 border border-[#E6E6E7] drop-shadow-lg shadow-md shadow-[#1B2855] transition-all duration-300"
        >
          <img src={img.downloadblueicon} alt="download" />
          Download Guide
        </button>
      </div>

      <!-- temp -->
      <div class="max-xl:hidden">
        <div class="flex justify-center mr-20">
          <img
            src={img.handbook_laptop}
            alt="handbook_laptop"
            class="relative z-0 left-80 scale-75 h-fit w-fit hover:scale-100 hover:z-100 transition-all duration-300"
          />
          <img
            src={img.handbook_tablet}
            alt="handbook_tablet"
            class="relative z-1 right-64 top-12 scale-75 h-fit w-fit hover:scale-100 transition-all duration-300"
          />
          <img
            src={img.handbook_mobile}
            alt="handbook_mobile"
            class="relative z-2 right-64 top-16 scale-75 h-fit w-fit mt-3t hover:scale-100 transition-all duration-300"
          />
        </div>
      </div>
    </div>

    <!-- Locker Form -->
    <div
      data-sr="up"
      class="w-full mt-20 grid grid-cols-1 lg:grid-cols-2 items-center max-md:px-auto"
    >
      <!-- Lock Form Steps -->
      <div
        data-sr-group
        data-sr="left"
        data-sr-stagger="120"
        class="grid grid-cols-1 lg:grid-cols-2 gap-5 p-5 md:px-8 lg:gap-20 lg:p-20 lg:m-5 lg:ml-20"
      >
        <div class="group lg:min-w-[170px]" data-sr-item>
          <div
            class="border border-[#74767E] text-[#74767E] group-hover:bg-[#74767E] transition-all ease-in-out duration-500 group-hover:text-white px-2 text-sm rounded-full w-fit p-1"
          >
            Step 1
          </div>
          <p class="py-1 lg:py-4 text-xl font-bold dark:text-[#b1b1b1]">
            Download the Locker Form
          </p>
          <p class="text-[#74767E] max-md:text-sm">
            Click the “Download Locker Form” button to get the Student Locker
            Agreement Form.
          </p>
        </div>

        <div class="gap-12 group lg:min-w-[170px]" data-sr-item>
          <div
            class="border border-[#74767E] text-[#74767E] group-hover:bg-[#74767E] transition-all ease-in-out duration-500 group-hover:text-white px-2 text-sm rounded-full w-fit p-1"
          >
            Step 2
          </div>
          <p class="py-1 lg:py-4 text-xl font-bold dark:text-[#b1b1b1]">
            Fill Out and Submit the Form
          </p>
          <p class="text-[#74767E] max-md:text-sm">
            Complete the form and submit it to the OCTA Office at the CCS New
            Building for verification and locker assignment.
          </p>
        </div>

        <div class="gap-12 group lg:min-w-[170px]" data-sr-item>
          <div
            class="border border-[#74767E] text-[#74767E] group-hover:bg-[#74767E] transition-all ease-in-out duration-500 group-hover:text-white px-2 text-sm rounded-full w-fit p-1"
          >
            Step 3
          </div>
          <p class="py-1 lg:py-4 text-xl font-bold dark:text-[#b1b1b1]">
            Pay and Sign the Agreement
          </p>
          <p class="text-[#74767E] max-md:text-sm">
            Pay the ₱150 rental fee for the semester, sign the Locker Agreement,
            and receive your locker key and number.
          </p>
        </div>

        <div class="gap-12 group lg:min-w-[170px]" data-sr-item>
          <div
            class="border border-[#74767E] text-[#74767E] group-hover:bg-[#74767E] transition-all ease-in-out duration-500 group-hover:text-white px-2 text-sm rounded-full w-fit p-1"
          >
            Step 4
          </div>
          <p class="py-1 lg:py-4 text-xl font-bold dark:text-[#b1b1b1]">
            Use and Return Responsibly
          </p>
          <p class="text-[#74767E] max-md:text-sm">
            Keep your locker clean and secure, and return the key at the end of
            the semester in good condition.
          </p>
        </div>
      </div>

      <!-- Download Locker Form -->
      <div
        class="flex flex-wrap flex-col px-6 lg:px-2 lg:mr-40 lg:items-end max-lg:order-first items-center text-center justify-center max-lg:mb-10"
      >
        <div class="flex flex-wrap gap-2 justify-center lg:justify-end">
          <p
            class=" text-4xl lg:text-5xl font-bold text-[#343235] dark:text-white"
          >
            Keep your
          </p>
          <p
            class=" text-4xl lg:text-5xl font-bold text-[#343235] dark:text-white"
          >
            essentials
          </p>
          <p class=" text-4xl lg:text-5xl font-bold text-[#F06336]">safe</p>
        </div>
        <div class="flex flex-wrap gap-2 justify-center lg:justify-end">
          <p
            class=" text-4xl lg:text-5xl font-bold text-[#343235] dark:text-white"
          >
            and
          </p>
          <p class=" text-4xl lg:text-5xl font-bold text-[#F06336]">
            accessible
          </p>
        </div>
        <button
          class="bg-[#F06336] text-white text-md rounded-3xl px-8 py-2 mt-5 justify-end w-fit items-center flex flex-nowrap gap-2 border-2 border-[#F06336] hover:bg-white hover:text-[#F06336] transition-all duration-500"
        >
          <img src={img.download} alt="download" />
          Download Director Form
        </button>
      </div>
    </div>

    <!-- tutorials / Projects / Reviewers -->
    <div
      data-sr-group
      data-sr="up"
      data-sr-stagger="120"
      class="grid grid-cols-1 xl:grid-cols-3 gap-8 px-8 lg:px-20 text-[#343235] max-lg:mt-20"
    >
      <!-- Tutorial -->
      <div
        data-sr-item
        class="border border-black rounded-3xl relative overflow-hidden bg-[#FFF8F0] md:h-[520px] h-[320px]"
      >
        <div class="flex flex-col items center md:p-5 md:gap-4 items-center">
          <p class="text-3xl md:text-5xl font-bold mt-4">Tutorial</p>
          <p class="text-sm md:text-base font-bold mt-1 md:mt-3 text-center">
            Study resources made for students
          </p>
          <button
            class="bg-[#F06336] text-white text-sm md:text-base rounded-3xl px-2 md:px-8 py-1 md:py-2 justify-end w-fit items-center flex flex-nowrap gap-2 m-1 mb-6 border-2 border-[#F06336] hover:bg-white hover:text-[#F06336] transition-all duration-500"
          >
            See more
          </button>
        </div>
        <div
          class="absolute md:top-60 left-1/2 -translate-x-1/2 h-80 -rotate-6 w-[130%] bg-white
        border-t border-black"
        >
          <div
            class="relative flex justify-center rotate-6 right-1 top-4 group max-md:scale-[67%] max-md:-translate-y-16 max-md:translate-x-2"
          >
            <img
              src={img.cybersec_course}
              alt="Github: A Crash Course for Beginners"
              class="relative scale-90 z-[1] left-[160px] group-hover:left-[120px] group-hover:scale-95 transition-all duration-300"
            />
            <img
              src={img.github_course}
              alt="Cybersecurity"
              class="z-[3] group-hover:scale-105 transition-all duration-300"
            />
            <img
              src={img.frontend_course}
              alt="frontend"
              class="relative scale-90 z-[2] right-[160px] group-hover:right-[120px] group-hover:scale-95 transition-all duration-300"
            />
          </div>
        </div>
      </div>
      <!-- Project -->
      <div
        data-sr-item
        class="border border-black rounded-3xl relative overflow-hidden bg-white md:h-[520px] h-[320px]"
      >
        <div class="flex flex-col items center md:p-5 md:gap-4 items-center">
          <p class=" text-3xl md:text-5xl font-bold mt-4">Project</p>
          <div></div>
          <p class="text-sm md:text-base font-bold mt-1 md:mt-3 text-center">
            Showcasing student creativty and innovation
          </p>
          <button
            class="bg-[#F06336] text-white text-sm md:text-base rounded-3xl px-2 md:px-8 py-1 md:py-2 justify-end w-fit items-center flex flex-nowrap gap-2 m-1 mb-6 border-2 border-[#F06336] hover:bg-white hover:text-[#F06336] transition-all duration-500"
          >
            See more
          </button>
        </div>
        <div
          class="absolute md:top-60 left-1/2 -translate-x-1/2 h-80 rotate-6 w-[130%] bg-[#FFF8F0]
        border-t border-black"
        >
          <div
            class="relative flex justify-center -rotate-6 right-1 lg:top-4 top-8 group max-md:scale-[60%] max-md:-translate-y-16"
          >
            <img
              src={img.figma_pic}
              alt="Github: A Crash Course for Beginners"
              class="relative z-[2] left-40 group-hover:-translate-y-11 group-hover:translate-x-48 group-hover:z-[1] transition-all duration-500"
            />
            <img
              src={img.nimbus}
              alt="Github: A Crash Course for Beginners"
              class="relative z-[1] bottom-12 left-12 group-hover:translate-x-8 group-hover:translate-y-24 group-hover:z-[3] transition-all duration-500"
            />
            <img
              src={img.voting_system}
              alt="Github: A Crash Course for Beginners"
              class="relative z-[3] top-11 right-56 group-hover:-translate-y-16 group-hover:-translate-x-40 group-hover:z-[2] transition-all duration-500"
            />
          </div>
        </div>
      </div>
      <!-- Reviewers -->
      <div
        data-sr-item
        class="border border-black rounded-3xl relative overflow-hidden bg-[#FFF8F0] md:h-[520px] h-[320px]"
      >
        <div class="flex flex-col items center md:p-5 md:gap-4 items-center">
          <p class=" text-3xl md:text-5xl font-bold mt-4">Reviewers</p>
          <p class="text-sm md:text-md font-bold mt-3">
            Learn new skills anytime, anywhere
          </p>
          <button
            class="bg-[#F06336] text-white text-sm md:text-base rounded-3xl px-2 md:px-8 py-1 md:py-2 justify-end w-fit items-center flex flex-nowrap gap-2 m-1 mb-6 border-2 border-[#F06336] hover:bg-white hover:text-[#F06336] transition-all duration-500"
          >
            See more
          </button>
        </div>
        <div
          class="bg-cover bg-center bg-repeat absolute md:top-60 left-1/2 -translate-x-1/2 h-80 -rotate-6 w-[130%] bg-white
        border-t border-black"
          style={`background-image: url(${img.reviewer_bg}); `}
        >
          <div
            class="bg-repeat relative flex justify-center rotate-6 right-2 top-10 left-4 group max-md:scale-[60%] max-md:-translate-y-16"
          >
            <img
              src={img.reviewer_1}
              alt="Reviewer"
              class="relative scale-125 z-[1] left-[80px] -rotate-[15deg] group-hover:-translate-y-4 group-hover:-translate-x-4 transition-all duration-300"
            />
            <img
              src={img.reviewer_2}
              alt="Reviewer"
              class="relative scale-125 z-[3] top-[12px] group-hover:-translate-y-4 transition-all duration-300"
            />
            <img
              src={img.reviewer_3}
              alt="Reviewr"
              class="relative scale-125 z-[2] right-[80px] rotate-[15deg] group-hover:-translate-y-4 group-hover:translate-x-4 transition-all duration-300"
            />
          </div>
        </div>
      </div>
    </div>
    <!-- end -->
  </div>
</Layout>
