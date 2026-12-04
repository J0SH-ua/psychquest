<script>
    import Layout from "@/Components/Layout.svelte";
    import * as data from "@/../datas.js";
    import { dark } from "@/../theme.js";
    import * as img from "@/../imagedata.js";
    import Card from "@/Card-Components-NewsLetter/LatestArticleCard.svelte";
    import {
    Related_Articles_Card,
    gallery_Card,
  } from "@/Card-Components-NewsLetter/ArrayObjectDatas.js"
  import GalleryCard from "./Card-Components-NewsLetter/GalleryCard.svelte";

    let currentState = "false";
</script>

<Layout>
  <div class="{currentState === 'true' ? 'hidden' : 'visible'}">

    <div class="relative">
    <div class="overflow-hidden mt-1">
      <img 
        src={img.otherCCSEvents} 
        alt=""
        class="w-screen min-h-[440px] h-auto object-cover transition-transform duration-700 hover:scale-105"
      />
    </div>
      

      <div class="px-6 md:px-8 lg:px-16 absolute bottom-0 mb-[5.5rem] md:mb-[8rem] ">
        <button class="bg-[#8A38F5] text-white px-6 py-1 rounded-full text-md mb-4 ">
          Upcoming Event
        </button>

        <h2 class="text-4xl xl:text-5xl font-bold text-white mb-2">
          CCS Hackathon 2025
        </h2>

        <span class="text-white text-lg">
          November 16, 2025
        </span>
      </div>
    </div>

    <div class="w-screen bg-white h-24 lg:rounded-t-[4.6rem] rounded-t-[2.6rem] -mt-16 relative ">
      <div class="pt-12 px-6 md:px-12 lg:px-16">
        <h6 class="text-[#343235]">
          NewsLetter >
          <span class="font-semibold">
            CCS Hackathon 2025
          </span>
        </h6>
      </div>
    </div>

    <div class="px-6 md:px-12 lg:px-16 bg-white">
      <div class="flex flex-col justify-between lg:flex-row">
      <div>
         <h2 class="text-3xl font-bold text-[#343235] mb-2 lg:mb-8">
        CCS Hackathon 2025 Sparks Innovation and Collaboration Among Students
      </h2>
      </div>
      <div class="flex flex-row gap-4">
        <img src={img.facebookIcon} alt="" class="h-[2.5rem] lg:h-[3.5rem]">
        <img src={img.uploadIcon} alt="" class="h-[2.5rem] lg:h-[3.5rem]">
      </div>
      </div>
     
      <div class="text-[#343235] mt-2">
      <p>The <span class="font-semibold">College of Computer Studies (CCS)</span> proudly hosted the much-anticipated CCS <span class="font-semibold">Hackathon 2025</span>, an annual coding and innovation competition that brought together some of the brightest and most creative minds from the department. Held on November 15–16, 2025, the event challenged students to design and develop innovative technology-driven solutions within a 24-hour timeframe.<br><br></p>

      <p>To further enrich the experience, the event featured mentorship sessions, interactive workshops, and guest talks from industry professionals who shared their expertise and insights into the fast-evolving world of technology. These sessions provided students with valuable guidance and inspiration, helping them bridge the gap between classroom learning and practical application.<br><br></p>

      <p>More than just a competition, the CCS Hackathon 2025 embodied the spirit of innovation and academic excellence that the College of Computer Studies strives to uphold. It provided a platform for students to showcase their talents, build confidence, and prepare for future opportunities in both academic competitions and industry challenges.<br><br></p>

      <p>With its success, the event reaffirmed CCS’s commitment to nurturing the next generation of innovators and problem-solvers who will contribute to advancements in technology and society.</p>
      </div>
    </div>
    <div >
      <div class="px-6 md:px-12 lg:px-16 pt-16 pb-24">
        <div class="shadow-xl border border-black rounded-xl py-6 px-2 md:px-8">
        <h1 class="text-[#343235] font-bold text-3xl md:text-[42px] mb-4 lg:mb-12">
          GALLERY
        </h1>
      <div class="flex justify-center ">
  <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
    {#each gallery_Card as card, i (i)}
      <GalleryCard image={card.image} />
    {/each}
  </div>
</div>
      </div>
      </div>
    </div>
    <div class="px-6 md:px-12 lg:px-16 pb-20">
      <div class="flex items-center gap-8">
      <div class="text-[#343235] font-bold text-3xl md:text-[42px] ">
        <h1>
          Produced by   
        </h1>
      </div>
      <div class="flex flex-grow border-t border-[#343235]
      ">
        </div>
</div>
        <div class="max-w-[22rem] mt-8">
          <div class="flex gap-4 border border-t border-[#343235] p-4 rounded-xl shadow-xl">
          <div>
            <img src={img.juan} alt="" class="h-[6rem]">
          
        </div>
          <div class="flex flex-col justify-center gap-1">
            <h5 class="text-[#343235] font-semibold
            text-xl">Juan Dela Cruz</h5>
            <h6 class="text-[#74767E] font-semibold"> Author</h6>
          </div>
          </div>
        </div>
        </div>
        <div class="px-6 md:px-12 lg:px-16 pb-8">  
        <div class="flex items-center gap-8">
          <div class="text-3xl md:text-[42px] font-bold text-[#343235]">
              Related <span class="text-[#F06336]">Articles</span>
          </div>
          <div class="flex border-t border-[#343235] flex-grow">
          </div>
        </div>
        </div>
        <div class="p-6">
        <div class="flex justify-center items-center flex-wrap gap-10 ">
          {#each Related_Articles_Card as card, i (i)}
          <Card
          image={card.image}
          title={card.title}
          date={card.date}
          badge={card.badge}
          size={card.size}
          description={card.description}
          descriptionResize={card.descriptionResize}
          changeButton={card.changeButton}
          />
          {/each}
        </div>
        </div>
        
  </div>
</Layout>
