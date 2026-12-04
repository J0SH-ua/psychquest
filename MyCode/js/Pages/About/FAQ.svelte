<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import { dark } from "@/../theme.js";
</script>

<Layout isActiveSub="FAQs" isActive="About">
  <div class="flex flex-col justify-center items-start w-full">
    <!--First Section-->

    <section
      class="w-screen min-h-[260px] bg-cover bg-center flex flex-col items-center justify-center text-center px-4 py-20 md:py-36"
      style={`background-image: url(${$dark ? img.FAQ_bannerdark : img.FAQ_banner});`}
    >
      <div>
        <h1 class="text-white text-3xl sm:text-4xl md:text-5xl font-bold">
          Frequently Asked Questions
        </h1>
        <p class="text-white text-base sm:text-lg mt-4">
          Find answers to common questions about OCTA and our programs
        </p>
      </div>
    </section>

    <!--Second Section-->
    <section
      class="w-screen bg-white py-24 text-center dark:bg-[#3A2A2F] transition-colors duration-500"
    >
      <div class="max-w-6xl mx-auto px-4 text-center">
        <h1
          class="text-black text-3xl sm:text-4xl md:text-5xl font-bold dark:text-white"
        >
          Browse by <span class="text-[#ED7735]">Category</span>
        </h1>
        <h4 class="text-gray-500 text-xs sm:text-sm mt-4 mb-20 dark:text-white">
          Select a category to find relevant questions
        </h4>
      </div>
      <!-- Membership -->
      <div
        class="grid sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto px-4 text-center gap-12"
      >
        <div class="flex flex-col items-center">
          <div>
            <img src={img.Membership} alt="Membership" class="mb-10" />
          </div>
          <span class="font-bold text-lg dark:text-white">Membership</span>
          <span class="text-sm text-gray-500 mt-1 dark:text-white"
            >Join OCTA and become part of our community</span
          >
        </div>

        <!-- Committees -->
        <div class="flex flex-col items-center">
          <div>
            <img src={img.Committees} alt="Committees" class="mb-10" />
          </div>
          <span class="font-bold text-lg dark:text-white">Committees</span>
          <span class="text-sm text-gray-500 mt-1 dark:text-white"
            >Learn our different committees</span
          >
        </div>

        <!-- Events & Activities -->
        <div class="flex flex-col items-center">
          <div>
            <img src={img.E_A} alt="Events and Activities" class="mb-10" />
          </div>
          <span class="font-bold text-lg dark:text-white"
            >Events and Activities</span
          >
          <span class="text-sm text-gray-500 mt-1 dark:text-white"
            >Information about OCTA Programs</span
          >
        </div>

        <!-- General -->
        <div class="flex flex-col items-center">
          <div>
            <img src={img.General} alt="General" class="mb-10" />
          </div>
          <span class="font-bold text-lg dark:text-white">General</span>
          <span class="text-sm text-gray-500 mt-1 dark:text-white"
            >Basic information about OCTA</span
          >
        </div>
      </div>

      <!-- Third Section: Question lists -->
      <section class="w-screen py-16">
        <div class="max-w-5xl mx-auto px-4 space-y-14">
          <!-- Membership -->
          <div class="space-y-6">
            <div class="flex items-center gap-3">
              <img
                src={img.Membership}
                alt="Membership"
                class="w-10 h-12 sm:w-10 sm:h-12"
              />
              <h2 class="text-lg sm:text-2xl font-bold dark:text-white">
                Membership
              </h2>
            </div>

            <div
              class="w-full space-y-6 text-xs sm:text-sm text-gray-800 dark:text-white"
            >
              <div class="flex items-center justify-between gap-4">
                <p>How do I join OCTA?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>What are the requirements to become a member?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>How much is the membership fee?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>What are the benefits of being an OCTA member?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>Can I renew my membership?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
            </div>
          </div>

          <!-- Committees -->
          <div class="space-y-6">
            <div class="flex items-center gap-3">
              <div>
                <img
                  src={img.Committees}
                  alt="Committees"
                  class="w-10 h-12 sm:w-10 sm:h-12"
                />
              </div>
              <h2 class="text-lg sm:text-2xl font-bold dark:text-white">
                Committees
              </h2>
            </div>

            <div
              class="w-full text-left space-y-6 text-sm text-gray-800 dark:text-white"
            >
              <div class="flex items-center justify-between gap-4">
                <p>How do I join a specific committee?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>What committees are available in OCTA?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>Can i join multiple committees?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>What are the responsibilities of committee members?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
            </div>
          </div>

          <!-- Events & Activities -->
          <div class="space-y-6">
            <div class="flex items-center gap-3">
              <div>
                <img
                  src={img.E_A}
                  alt="Event and Activities"
                  class="w-10 h-12 sm:w-10 sm:h-12"
                />
              </div>
              <h2 class="text-lg sm:text-2xl font-bold dark:text-white">
                Events and Activities
              </h2>
            </div>

            <div
              class="w-full text-left space-y-6 text-sm text-gray-800 dark:text-white"
            >
              <div class="flex items-center justify-between">
                <p>What types of events does OCTA organize?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>How can I participate in OCTA events?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>Are OCTA events free for members?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>How do I propose an event or activity?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
            </div>
          </div>

          <!-- General Information -->
          <div class="space-y-6">
            <div class="flex items-center gap-3">
              <div>
                <img
                  src={img.General}
                  alt="General"
                  class="w-10 h-12 sm:w-10 sm:h-12"
                />
              </div>
              <h2 class="text-lg sm:text-2xl font-bold dark:text-white">
                General Information
              </h2>
            </div>

            <div
              class="w-full text-left space-y-6 text-sm text-gray-800 dark:text-white"
            >
              <div class="flex items-center justify-between">
                <p>What is OCTA?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>What is OCTA’s mission and vision?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>How can I contact OCTA officers?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>What is the Freedom Wall?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>Can non-CCS students join OCTA?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
              <div class="flex items-center justify-between">
                <p>How often does OCTA hold meetings?</p>
                <img src={img.dot} alt="dot" class="w-8 h-8" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  </div></Layout
>
