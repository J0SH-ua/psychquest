<script>
  import Layout from "@/Components/Layout.svelte";
  import * as img from "@/../imagedata.js";
  import * as data from "@/../datas.js";
  import { inertia } from "@inertiajs/svelte";
  import { dark } from "@/../theme.js";

  let emailDraft = "";
  let emailValue = "";

  function comingSoon() {
    alert("This feature is coming soon!");
  }

  const TagColor = (tag) => {
    switch (tag) {
      case "Event":
        return "bg-blue-400";
      case "Project":
        return "bg-[#F06336]";
      case "News":
        return "bg-[#D9392B]";
      default:
        return "bg-black";
    }
  };

  let currentState = "false";
  let currentResponse = "false";
</script>

<Layout isActive="Home" underDevelopment={currentState}>
  <div class="overflow-hidden">
    <!-- Sign In / Hero Section -->
    <div
      data-sr="up"
      class="space-y-3 bg-cover relative flex justify-center py-[8%] md:py-[18%] xl:py-[8%] md:px-[10%] lg:py-[13%]
      flex-col md:flex-row items-center transition-colors duration-500
       "
      style={`background-image: url(${$dark ? img.darkBg : img.new_bg});`}
    >
      <div
        class="md:w-[50%] max-md:flex max-md:items-center max-md:flex-col space-y-5"
      >
        <h1
          class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl w-full max-md:text-center max-w-xs sm:max-w-lg font-bold text-black dark:text-white
          transition-colors duration-500"
          class:drop_shadow-orange={$dark}
        >
          <span
            class="text-[#D84315] dark:text-[#ED7735] transition-colors duration-500"
            >Organization</span
          > for Computing and Technology Advancement
        </h1>
        <p
          class="text-[#74767E] dark:text-[#FAA577] max-md:px-10 max-md:mt-4 max-md:text-center transition-colors duration-500"
        >
          Unite. Innovate. Lead the Future of Technology.
        </p>
        <button
          on:click={comingSoon}
          class="cursor-pointer shadow text-sm md:text-auto bg-[#F06336] dark:bg-[#ED7735] border hover:border-[#D9392B] text-white rounded-[40px]
           p-2 px-8 font-semibold md:px-9 max-md:mb-10 transition-colors duration-300 dark:hover:bg-white hover:bg-white hover:text-[#D9392B]"
        >
          Sign In
        </button>
      </div>
      <div class="md:w-[50%] w-80 sm:w-96 xl:scale-100 md:scale-125">
        <img src={img.HeadImages} alt="Logo" class="w-70 h-auto" />
      </div>
    </div>

    <div
      data-sr="left"
      class="flex flex-col items-center text-center border-t-2 border-b-2 w-full border-black dark:border-[#575757] xl:py-4 lg:py-2 justify-center transition-colors duration-500"
    >
      <p
        class="hidden md:block lg:text-xl md:text-lg
         font-bold py-3 text-[#343235] dark:text-white max-md:my-2 transition-colors duration-500 md:max-w-[700px] lg:max-w-[700px] xl:max-w-max"
      >
        A recognized student body organization under the College of Computer
        Studies at Laguna State Polytechnic University- San Pablo City Campus
      </p>

      <p
        class="md:hidden text-lg md:text-4xl font-bold py-3 text-[#343235] dark:text-white max-w-[295px] sm:max-w-lg"
      >
        <span class="text-[#D9392B] dark:text-[#ED7735]">OCTA </span>is a
        recognized student body at Laguna State Polytechnic University-San Pablo
        City Campus
      </p>
    </div>

    <div class="flex flex-col space-y-10 xl:space-y-0">
      <!-- Expectation Section -->

      <div
        data-sr="right"
        class="flex flex-col justify-center xl:gap-28 lg:py-24"
      >
        <div class="md:block hidden lg:hidden text-center font-bold py-6">
          <h1
            class="text-2xl sm:text-3xl xl:text-4xl text-black dark:text-white transition-colors duration-500"
          >
            Who Are We?
          </h1>
          <h1
            class="text-[#F06336] text-4xl sm:text-5xl xl:text-6xl tracking-wider"
          >
            OCTA
          </h1>
        </div>
        <div class="flex md:flex-row flex-col justify-center xl:gap-24">
          <a
            target="_blank"
            href="https://web.facebook.com/CCSOCTA"
            class=" bg-[#F8F8F8] dark:bg-[#402C17] border-2 border-black dark:border-[#575757]
         rounded-[40px] xl:p-5 shadow-unchanged group transition-colors duration-500 justify-center flex scale-75 md:scale-[0.8] lg:scale-90 xl:scale-100
          
         "
          >
            <img
              src={$dark ? img.dark_octa_logo : img.Logo_Svg}
              alt="Octa_Logo"
              class="xl:size-96 sm:size-[500px] group-hover:rotate-12 transition-all duration-500"
              style=""
            />
          </a>

          <div
            class=" flex flex-col space-y-3 md:space-y-14 lg:space-y-0 px-10 xl:px-0"
          >
            <div class="block md:hidden lg:block text-center font-bold py-6">
              <h1
                class=" text-2xl sm:text-3xl lg:text-4xl text-black dark:text-white transition-colors duration-500"
              >
                Who Are We?
              </h1>
              <h1
                class="text-[#F06336] text-4xl sm:text-5xl lg:text-6xl tracking-wider"
              >
                OCTA
              </h1>
            </div>

            <div
              class="bg-white text-black dark:text-white dark:bg-[#1F1D26] text-left border-2 border-black
           dark:border-[#575757] transition-colors duration-500 rounded-[30px] xl:py-10 xl:px-7 p-5 xl:max-w-[600px]
            md:max-w-[500px] text-sm shadow-unchanged
           "
            >
              <p class="">
                The <span class="font-bold"
                  >Organization for Computing and Technology Advancement (OCTA)</span
                > is the official student council of the College of Computer Studies
                at LSPU – San Pablo City Campus. It is an academic and student-led
                organization established to promote both academic and non-academic
                initiatives within the College of Computer Studies. OCTA seeks to
                develop the skills, knowledge, and leadership abilities of its members
                while fostering a sense of unity among computing and technology enthusiasts.
                The organization also aims to support the College by encouraging
                collaboration among students, faculty, and staff, and by applying
                its collective knowledge to benefit the academic community and society
                at large.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-20">
        <!-- Explore Section -->
        <div
          data-sr="up"
          class="transition-colors duration-500 xl:px-16 px-10 py-8 flex md:flex-row flex-col justify-center bg-[#FFF8F0] dark:bg-[#1F1D26]
         border-t-2 border-b-2 border-black dark:border-[#575757] gap-14"
        >
          <div class="md:space-y-5 space-y-3 lg:py-20 text-center md:text-left">
            <h1
              class="font-bold text-2xl sm:text-3xl md:text-2xl lg:text-4xl text-black dark:text-white transition-colors duration-500
            "
            >
              <span class="text-[#F06336]">Explore</span> Our Sub-Organizations
            </h1>
            <p
              class="text-black dark:text-white text-xs lg:text-sm text-left transition-colors duration-500 max-w-sm sm:max-w-md
            place-self-center lg:place-self-auto"
            >
              Whether you're passionate about building tech solutions or
              mastering algorithms, there's a place for you at OCTA. Join BSIT
              or ALGO and be the next leaders to make a change.
            </p>
          </div>
          <div class="flex gap-4 sm:gap-10 justify-center">
            <a
              target="_blank"
              href="https://web.facebook.com/profile.php?id=61565533234421"
              class="  transition-colors duration-500"
            >
              <div
                class="group shadow-unchanged bg-[#F8F8F8] dark:bg-[#402C17] border-2
         border-black dark:border-[#575757] rounded-[30px] flex justify-center"
              >
                <img
                  src={$dark ? img.dark_algo_logo : img.Algo_svg}
                  alt="Algo_Logo"
                  class="
             group-hover:rotate-12 transition-all duration-500"
                />
              </div>
            </a>
            <a
              target="_blank"
              href="https://web.facebook.com/profile.php?id=61565154295036"
              class="group transition-colors duration-500"
            >
              <div
                class="group shadow-unchanged bg-[#F8F8F8] dark:bg-[#402C17] border-2 border-black dark:border-[#575757] rounded-[30px] flex justify-center"
              >
                <img
                  src={$dark ? img.dark_bsit_logo : img.Bsit_svg}
                  alt="Bsit_Logo"
                  class=" 
            group-hover:rotate-12 transition-all duration-500"
                />
              </div>
            </a>
          </div>
        </div>

        <!-- Newsletter Section -->
        <div class="">
          <div class="justify-center text-center xl:space-y-3 space-y-1">
            <h1
              class="lg:text-4xl sm:text-3xl text-2xl font-bold text-[#F06336] dark:text-[#ED7735] transition-colors duration-500"
            >
              OCTA Newsletter
            </h1>
            <p
              class="text-xs lg:text-sm font-bold py-3 text-[#343235] dark:text-white transition-colors duration-500
            place-self-center max-w-60 sm:max-w-96"
            >
              latest initiatives, student projects, or upcoming events
            </p>
            <div>
              <a
                use:inertia
                href="/newsletter"
                class="font-semibold cursor-pointer shadow xl:text-sm text-xs bg-[#F06336] dark:bg-[#ED7735] border hover:border-[#D9392B] text-white rounded-[40px]
           p-2 px-8 md:px-9 transition-colors duration-300 dark:hover:bg-white hover:bg-white hover:text-[#D9392B]"
              >
                See more
              </a>
            </div>
          </div>
          <div
            class="flex flex-wrap justify-center gap-6 p-10 md:p-6"
            data-sr-group
            data-sr="up"
            data-sr-stagger="120"
          >
            <!--Cards-->
            {#each data.NewsAndEvents as { logo, tag, title, description, link }}
              <a
                href="{link} "
                target="_blank"
                class="block cursor-pointer xl:mt-10"
                data-sr-item
              >
                <div
                  class="group lg:max-w-md sm:max-w-[265px] md:max-w-xs max-w-md text-white rounded-[40px] overflow-hidden shadow-lg border-black dark:border-[#343235]
              transition-colors duration-500 border-solid border-2 dark:border-b-4 dark:border-t-2 dark:border-r-2 dark:border-l-2 sm:h-80 shadow-news"
                >
                  <div class="relative">
                    <div class="border overflow-hidden">
                      <img
                        src={logo}
                        alt=""
                        class="inset-0 z-10 group-hover:scale-110 scale-105 transition-transform duration-500 ease-out"
                      />
                    </div>

                    <div class="absolute left-5 top-3 z-10">
                      <span
                        class={"text-white text-xs font-bold px-5 rounded-full " +
                          TagColor(tag)}>{tag}</span
                      >
                    </div>
                  </div>

                  <div
                    class="p-4 text-black dark:text-white transition-colors duration-500"
                  >
                    <h1 class="text-sm font-bold mb-2">{title}</h1>
                    <p class="text-xs">{description}</p>
                  </div>
                </div>
              </a>
            {/each}
          </div>
        </div>
        <!-- Freedom Section -->
        <div
          data-sr="left"
          class="dark:border border-black my-20 bg-gradient-to-b dark:bg-gradient-to-b from-[#F06336] to-[#E92088] dark:from-[#F03636] dark:to-[#E98520] transition-all duration-500 flex max-md:flex-col-reverse max-md:border-y-2 max-md:border-black"
          class:shadow-freedom={$dark}
        >
          <div class="pt-10 md:pt-20">
            <img
              src={img.post}
              alt="post"
              class="md:w-80 xl:w-auto h-auto lg:w-[630px]"
            />
          </div>
          <div
            class="text-white justify-center font-bold my-auto max-md:p-4 max-md:px-10"
          >
            <h2
              class="py-3 md:py-5 max-md:mb-4 lg:text-left text-center text-sm lg:text-md"
            >
              Your Voice. Your Space.
            </h2>
            <h1
              class="text-2xl sm:text-3xl lg:text-4xl md:text-5xl lg:text-left text-center"
            >
              FREEDOM WALL
            </h1>
            <p
              class="lg:text-xs text-[10px] py-6 md:py-10 max-w-sm sm:max-w-[290px] place-self-center"
            >
              The OCTA Freedom Wall is a dedicated online space where students
              of the College of Computer Studies can freely share their
              thoughts, ideas, and experiences.
            </p>
            <div
              class="max-lg:grid max-lg:place-content-center md:-mt-8 lg:mt-3"
            >
              <button
                on:click={comingSoon}
                class="font-bold cursor-pointer text-[12px] shadow xl:text-sm bg-white text-[#D9392B] rounded-[40px]
              p-3 px-9 transition-colors duration-300 hover:bg-[#D9392B] hover:text-white lg:place-self-center flex"
              >
                Create a Message
              </button>
            </div>
          </div>
        </div>

        <!-- Exclusives Section-->
        <div
          data-sr="right"
          class="dark:bg-[#1F1D26] transition-all duration-500 justify-center bg-[#FFF8F0]
         border-black border-solid border-2 dark:border-[#3F3F3F] dark:border-b-[10px]
         py-7 px-4 max-w-[90%] md:max-w-[80%] mx-auto rounded-3xl shadows my-[10%] max-md:gap-y-6 flex-wrap flex xl:flex-nowrap"
          class:shadow_exclusive={!$dark}
        >
          <div class="p-4 lg:max-w-[50%] xl:max-w-[30%]">
            <h1
              class="font-bold xl:text-2xl text-xl dark:text-white transition-colors duration-500 text-center xl:text-left"
            >
              Unlock exclusive tutorials and reviewers by signing in with your
              institutional account.
            </h1>
            <div class="mt-10">
              <button
                on:click={comingSoon}
                class="cursor-pointer shadow text-small dark:bg-[#ED7735] dark:hover:bg-white bg-[#D9392B] text-white
               rounded-[40px] p-2 px-9 transition-colors duration-300 hover:bg-white hover:text-[#D9392B] flex place-self-center xl:place-self-start"
              >
                Sign In
              </button>
            </div>
          </div>
          <div
            class="text-xs md:text-sm flex flex-col justify-center space-y-4 font-bold"
          >
            <p class="flex items-center space-x-2">
              <svg
                class="text-white dark:text-black transition-colors duration-500"
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  class="text-black dark:text-white transition-colors duration-500"
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M13.041 25.625C14.6661 25.625 16.2753 25.3049 17.7767 24.683C19.2781 24.0611 20.6423 23.1496 21.7915 22.0004C22.9406 20.8513 23.8521 19.4871 24.474 17.9857C25.0959 16.4843 25.416 14.8751 25.416 13.25C25.416 11.6249 25.0959 10.0157 24.474 8.51429C23.8521 7.01289 22.9406 5.64868 21.7915 4.49955C20.6423 3.35043 19.2781 2.43889 17.7767 1.81699C16.2753 1.19509 14.6661 0.875 13.041 0.875C9.75896 0.875 6.61133 2.17879 4.29057 4.49955C1.96981 6.82032 0.666016 9.96795 0.666016 13.25C0.666016 16.5321 1.96981 19.6797 4.29057 22.0004C6.61133 24.3212 9.75896 25.625 13.041 25.625ZM12.722 18.255L19.597 10.005L17.485 8.245L11.5725 15.3386L8.51314 12.2779L6.56889 14.2221L10.6939 18.3471L11.7581 19.4114L12.722 18.255Z"
                  fill="currentColor"
                />
              </svg>
              <span class="dark:text-white transition-colors duration-500"
                >Access subject-specific reviewers anytime</span
              >
            </p>
            <p class="flex items-center space-x-2">
              <svg
                class="text-white dark:text-black transition-colors duration-500"
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  class="text-black dark:text-white transition-colors duration-500"
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M13.041 25.625C14.6661 25.625 16.2753 25.3049 17.7767 24.683C19.2781 24.0611 20.6423 23.1496 21.7915 22.0004C22.9406 20.8513 23.8521 19.4871 24.474 17.9857C25.0959 16.4843 25.416 14.8751 25.416 13.25C25.416 11.6249 25.0959 10.0157 24.474 8.51429C23.8521 7.01289 22.9406 5.64868 21.7915 4.49955C20.6423 3.35043 19.2781 2.43889 17.7767 1.81699C16.2753 1.19509 14.6661 0.875 13.041 0.875C9.75896 0.875 6.61133 2.17879 4.29057 4.49955C1.96981 6.82032 0.666016 9.96795 0.666016 13.25C0.666016 16.5321 1.96981 19.6797 4.29057 22.0004C6.61133 24.3212 9.75896 25.625 13.041 25.625ZM12.722 18.255L19.597 10.005L17.485 8.245L11.5725 15.3386L8.51314 12.2779L6.56889 14.2221L10.6939 18.3471L11.7581 19.4114L12.722 18.255Z"
                  fill="currentColor"
                />
              </svg>
              <span class="dark:text-white transition-colors duration-500"
                >Coding tutorials</span
              >
            </p>
            <p class="flex items-center space-x-2">
              <svg
                class="text-white dark:text-black transition-colors duration-500"
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  class="text-black dark:text-white transition-colors duration-500"
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M13.041 25.625C14.6661 25.625 16.2753 25.3049 17.7767 24.683C19.2781 24.0611 20.6423 23.1496 21.7915 22.0004C22.9406 20.8513 23.8521 19.4871 24.474 17.9857C25.0959 16.4843 25.416 14.8751 25.416 13.25C25.416 11.6249 25.0959 10.0157 24.474 8.51429C23.8521 7.01289 22.9406 5.64868 21.7915 4.49955C20.6423 3.35043 19.2781 2.43889 17.7767 1.81699C16.2753 1.19509 14.6661 0.875 13.041 0.875C9.75896 0.875 6.61133 2.17879 4.29057 4.49955C1.96981 6.82032 0.666016 9.96795 0.666016 13.25C0.666016 16.5321 1.96981 19.6797 4.29057 22.0004C6.61133 24.3212 9.75896 25.625 13.041 25.625ZM12.722 18.255L19.597 10.005L17.485 8.245L11.5725 15.3386L8.51314 12.2779L6.56889 14.2221L10.6939 18.3471L11.7581 19.4114L12.722 18.255Z"
                  fill="currentColor"
                />
              </svg>
              <span class="dark:text-white transition-colors duration-500"
                >Exam preparations</span
              >
            </p>
          </div>
          <img src={img.social} alt="" width="300" height="auto" class="my-4" />
        </div>

        <!-- Gmail Section -->
        <div class="my-[5%]" data-sr="up">
          <div class="text-center py-auto">
            <h1
              class="font-bold text-2xl sm:text-3xl md:text-4xl gap-x-1 flex justify-center max-md:flex-col max-md:px-5"
            >
              <span class="transition-colors duration-500 dark:text-white"
                >Join 0ur</span
              >
              <span
                class="text-[#D9392B] dark:text-[#ED7735] transition-colors duration-500"
                >Upcoming Events</span
              >
            </h1>
            <p
              class="py-3 lg:text-md text-sm transition-colors duration-500 dark:text-white max-w-[200px] sm:max-w-max place-self-center"
            >
              Be the first to know about OCTA’s events, projects, and
              opportunities
            </p>
          </div>

          <div
            class="w-[90%] md:max-w-lg mx-auto p-6 bg-white dark:bg- border-black border-2 dark:border-b-4 dark:bg-[#1F1D26] transition-all duration-500 dark:border-[#575757] rounded-3xl shadow-md my-10"
          >
            <p
              class="text-xs font-semibold text-center mb-4 max-md:p-2 transition-colors duration-500 dark:text-white"
            >
              Subscribe to our newsletter so you never miss an update.
            </p>

            <form
              class="flex items-center space-x-2 border border-black dark:border-[#575757] dark:bg-[#3F3F3F] border-1 transition-colors duration-500 rounded-xl px-3 py-2 max-md:mb-4"
            >
              <input
                type="email"
                class="w-full px-3 text-sm outline-none dark:bg-[#3F3F3F] dark:placeholder-white dark:text-white transition-colors duration-500"
                placeholder="Your email"
                bind:value={emailDraft}
                required
              />

              <button
                on:click={() => (emailValue = emailDraft)}
                type="submit"
                class="cursor-pointer px-2 py-2 bg-gray-800 text-white rounded-lg dark:text-gray-800 dark:bg-white transition-colors duration-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 18 18"
                  fill="currentColor"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M2 9h13m0 0l-4-4m4 4l-4 4" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</Layout>
