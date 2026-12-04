<script>
  import Layout from "@/Components/Layout.svelte";
  import * as data from "@/../datas.js";
  import * as img from "@/../imagedata.js";
  import { dark } from "@/../theme.js";
  import * as reports from "@/../reportData.js";
  import Nav from "./Components/Nav.svelte";

  let showFund = false;
  let showCategory = false;
  let selectedFund = "";
  let selectedCategory = "";
  let viewFile = false;
  let selectedReport = null;

  function toggleFund() {
    showFund = !showFund;
    showCategory = false;
  }

  function toggleCategory() {
    showCategory = !showCategory;
    showFund = false;
  }

  function toggleViewFile(image) {
    viewFile = !viewFile;
    if (image) {
      selectedReport = image;
    }
  }
  // Temporary Data
  const fundArray = [
    "College Fund",
    "Organization Fund",
    "Event Fund",
    "Project Fund",
    "External Sponsorship",
    "Miscellaneous Fund",
  ];
  const categoryArray = [
    "Budget Proposal",
    "Expense Report",
    "Financial Summary",
    "Procurement / Supplies",
    "Event Financial Report",
    "Project Expenditure",
    "Transparency Report",
  ];

  /// -------------------------------------- Temporary Pagination
  const itemsPerPage = 16;
  let currentPage = 1;
  $: totalPages = Math.ceil(reports.reportData.length / itemsPerPage);
  $: paginatedData = reports.reportData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  function Pagination(page) {
    if (page >= 1 && page <= totalPages) {
      currentPage = page;
    }
  }
</script>

<Layout isActive="Reports" underDevelopment="false">
  <div class="">
    <!-- Hero Section -->
    <div
      data-sr="up"
      class="bg-cover justify-center pt-4 items-center md:px-5 max-md:bg-center
      dark:bg-none
      "
      style={`background-image: url(${img.dark_octagon_bg}); `}
    >
      <div class="text-center text-[#343235] font-sans mt-16 mb-40 pt-2">
        <div
          class="flex flex-wrap md:flex-nowrap gap-3 justify-center mb-4 mt-5"
        >
          <h1 class="text-5xl font-bold text-[#343235] dark:text-white">
            OCTA
          </h1>
          <h1 class="text-5xl font-bold text-[#F06336]">Financial Reports</h1>
        </div>

        <h4
          class="px-4 text-[#74767E] text-xl w-[90%] md:w-[38%] mx-auto max-md:mt-8"
        >
          See how CCS upholds transparency and financial responsibility. From
          project budgets to fund allocations, it all starts here
        </h4>
      </div>

      <div
        class="grid grid-cols-1 lg:grid-cols-2 gap-y-7 justify-center mt-20 mb-2 px-1 lg:px-10 w-[80%] mx-auto font-bold items-center"
      >
        <div
          class="flex flex-wrap lg:flex-nowrap gap-1 lg:gap-5 items-center dark:text-white flex-col lg:flex-row"
        >
          <h6>Event Name:</h6>
          <div
            class="rounded-[12px] border-2 w-full lg:w-[75%] border-[#B6B6B6] dark:border-[#e9e9e9] flex items-center gap-2 truncate px-2 py-1 dark:bg-[#202020] lg:ml-4"
          >
            <input
              placeholder="Search"
              class="border-0 outline-none flex-1 text-sm rounded-lg py-1 dark:bg-[#202020] dark:text-white"
            />
            <img
              src={img.magnifying}
              alt="magnifying glass"
              class="w-4 h-4 mr-2"
            />
          </div>
        </div>
        <!-- Filters -->
        <div
          class="flex flex-wrap lg:flex-nowrap gap-1 lg:gap-5 items-center dark:text-white flex-col lg:flex-row"
        >
          <h6>Filter:</h6>
          <div
            class="relative flex gap-3 flex-wrap lg:flex-nowrap max-lg:justify-center w-full"
          >
            <!-- Fund -->
            <button
              on:click={toggleFund}
              class="rounded-[12px] border-2 w-full lg:w-[70%] border-[#B6B6B6] dark:border-[#e9e9e9] flex justify-start items-center gap-2 truncate px-2 pr-3 py-1 bg-white dark:bg-[#202020]"
            >
              <p
                class="border-0 outline-none flex-1 text-sm rounded-lg py-1 text-black dark:text-white flex"
              >
                Fund Type: {selectedFund}
              </p>
              <svg
                class="mt-1 text-black dark:text-white
                      transform transition-transform duration-300
                      {showFund ? 'rotate-180' : ''}"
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
                />
              </svg>
            </button>
            <!-- Category -->
            <button
              on:click={toggleCategory}
              class="rounded-[12px] border-2 w-full lg:w-[70%] border-[#B6B6B6] flex items-center gap-2 truncate px-2 py-1 bg-white dark:bg-[#202020] relative cursor-pointer"
            >
              <p
                class="border-0 outline-none flex-1 text-sm rounded-lg py-1 text-black dark:text-white flex"
              >
                Category: {selectedCategory}
              </p>
              <svg
                class="mt-1 text-black dark:text-white
                      transform transition-transform duration-300
                      {showCategory ? 'rotate-180' : ''}"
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
                />
              </svg>
            </button>
            <!-- Dropdowns -->
            {#if showFund}
              <div
                class="absolute top-12 lg:top-full lg:left-0 lg:mt-2 lg:w-[49%] bg-white dark:bg-[#202020] rounded-lg z-10 shadow-adjusted"
              >
                <ul>
                  <li class="py-1"></li>
                  {#each fundArray as fund}
                    <li
                      class="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer w-full"
                    >
                      <button
                        class="w-full text-left font-normal text-base"
                        on:click={() => {
                          selectedFund = fund;
                          showFund = false;
                        }}
                      >
                        {fund}
                      </button>
                    </li>
                  {/each}
                  <li class="py-1"></li>
                </ul>
              </div>
            {/if}
            {#if showCategory}
              <div
                class="absolute mt-1 top-24 lg:top-full lg:left-0 lg:mt-2 lg:w-[49%] bg-white dark:bg-[#202020] rounded-lg z-10 lg:translate-x-[104%] shadow-adjusted"
              >
                <ul>
                  <li class="py-1"></li>
                  {#each categoryArray as category}
                    <li
                      class="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                    >
                      <button
                        class="w-full text-left font-normal text-base"
                        on:click={() => {
                          selectedCategory = category;
                          showCategory = false;
                        }}
                      >
                        {category}
                      </button>
                    </li>
                  {/each}
                  <li class="py-1"></li>
                </ul>
              </div>
            {/if}
          </div>
        </div>
        <!-- Publish -->
        <div
          class="relative flex flex-wrap lg:flex-nowrap gap-1 lg:gap-5 items-center dark:text-white flex-col lg:flex-row w-full"
        >
          <h6 class=" flex max-lg:flex-nowrap whitespace-nowrap">
            Publishing Date:
          </h6>
          <div
            class="flex gap-3 flex-wrap lg:flex-nowrap max-lg:justify-center w-full justify-start"
          >
            <div
              class="rounded-[12px] border-2 lg:w-[35%] w-full border-[#B6B6B6] dark:border-[#e9e9e9] flex items-center gap-1 truncate px-2 py-1 bg-white dark:bg-[#202020]"
            >
              <input
                placeholder="Search"
                type="datetime-local"
                class="border-0 outline-none text-sm rounded-lg py-1 dark:bg-[#202020] px-2 w-full font-normal"
              />
            </div>
            <div
              class="w-[20px] border-t-2 border-black mt-5 max-lg:hidden"
            ></div>
            <div
              class="rounded-[12px] border-2 lg:w-[35%] w-full border-[#B6B6B6] dark:border-[#e9e9e9] flex items-center gap-1 truncate px-2 py-1 bg-white dark:bg-[#202020]"
            >
              <input
                placeholder="Search"
                type="datetime-local"
                class="border-0 outline-none text-sm rounded-lg py-1 dark:bg-[#202020] px-2 w-full font-normal"
              />
            </div>
          </div>

          <!-- Date Select -->
        </div>
        <!-- Search Button -->
        <button
          class="bg-[#F06336] text-white rounded-3xl px-5 py-2 max-lg:w-[40%] justify-self-center lg:justify-self-end font-normal border-2 border-[#F06336] hover:bg-white hover:text-[#F06336] transition-all duration-500"
        >
          Search
        </button>
      </div>
      <div
        class="w-full flex flex-wrap md:flex-nowrap gap-2 lg:mt-16 lg:px-10 px-4 justify-center lg:justify-start items-center"
      >
        <div
          class="max-md:order-1 max-md:mt-6 lg:flex lg:flex-nowrap lg:gap-3 justify-center items-center"
        >
          <h1
            class=" text-4xl font-bold text-[#343235] dark:text-white max-md:flex max-md:justify-center"
          >
            Financial
          </h1>
          <h1
            class=" text-4xl font-bold text-[#F06336] max-md:flex max-md:justify-center"
          >
            Reports
          </h1>
        </div>
        <div class="w-full border-t-2 border-black mt-5 lg:ml-6"></div>
      </div>
    </div>

    <!-- Financial Report -->
    <div
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-5 md:gap-20 p-16 lg:mt-10"
      data-sr-group
      data-sr="up"
      data-sr-stagger="95"
    >
      {#each paginatedData as { image, title, date }}
        <button
          class=" rounded-2xl shadow-xl opacity-90 overflow-hidden border border-[#343235] dark:border-[#aaaaaa] flex flex-col aspect-square group"
          data-sr-item
          on:click={() => toggleViewFile(image)}
        >
          <!-- Image  dark:text-white-->
          <div class="relative z-0 w-full overflow-hidden h-[50%]">
            <img
              src={image}
              alt={title}
              class="w-full object-cover group-hover:translate-y-4 transition-transform duration-500"
            />
          </div>
          <div
            class="px-4 p-2 md:p-6 flex flex-col gap-1 md:gap-3 rounded-t-3xl border-t border-[#343235] dark:border-[#aaaaaa] z-1 overflow-hidden"
          >
            <h3
              class="text-sm md:text-base lg:text-xl font-bold text-[#343235] dark:text-white group-hover:text-[#afafaf] flex text-left"
            >
              {title}
            </h3>
            <span
              class="border border-[#343235] dark:border-[#aaaaaa] text-[#616161] dark:text-[#afaeae] px-3 font-semibold rounded-full text-[12px] md:text-sm w-fit"
            >
              {date}
            </span>
          </div>
        </button>
      {/each}
    </div>

    <!-- tempt view -->
    <div class="flex justify-center">
      {#if viewFile}
        <button
          class="fixed inset-0 bg-black/30 z-[9999] flex justify-center items-center p-4"
          on:click={toggleViewFile}
        >
          <div on:click|stopPropagation class="cursor-auto">
            <img
              src={selectedReport}
              alt="Selected Report"
              class=" border z-[999999] m-5 w-[80vw] md:w-auto pointer-events-none h-auto md:h-[80vh]"
            />
          </div>
        </button>
      {/if}
    </div>
    <!-- Temporary Pagination -->
    <div
      class="font-bold text-lg w-full flex justify-center gap-5 items-center dark:text-white"
      data-sr="left"
    >
      <!-- FIRST -->
      <button on:click={() => Pagination(1)} disabled={currentPage === 1}>
        &lt;&lt;
      </button>
      <!-- PREV -->
      <button
        on:click={() => Pagination(currentPage - 1)}
        disabled={currentPage === 1}
      >
        &lt;
      </button>
      <!-- PAGE NUMBERS -->
      {#each Array(totalPages) as _, i}
        <button
          on:click={() => Pagination(i + 1)}
          class:underline={currentPage === i + 1}
        >
          {i + 1}
        </button>
      {/each}
      <!-- NEXT -->
      <button
        on:click={() => Pagination(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        &gt;
      </button>
      <!-- LAST -->
      <button
        on:click={() => Pagination(totalPages)}
        disabled={currentPage === totalPages}
      >
        &gt;&gt;
      </button>
    </div>
  </div>
</Layout>
