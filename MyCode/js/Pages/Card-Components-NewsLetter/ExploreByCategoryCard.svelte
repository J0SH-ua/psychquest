<script>
export let image;
export let title;
export let date;
export let description;
export let badge;
</script>

<div class="grid grid-cols-1 xl:grid-cols-2 gap-2 xl:gap-8 mb-12 group items-start">
  <div class="overflow-hidden rounded-xl h-64 xl:h-auto">
    <img
      src={image}
      alt=""
      class="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-110 cursor-pointer"
    />
  </div>
  
  <div class="pt-2">
    <h3 class="font-bold text-lg pb-2 text-[#343235] max-w-[20rem] transition group-hover:opacity-70">
      {title}
    </h3>
    <p class="text-[#6E6E6E] max-w-[18rem] text-sm">
      {description}
    </p>
    <div class="pt-4 flex flex-wrap gap-2">
      <button class="border text-white rounded-full bg-[#F06336] font-medium px-4">
        {badge}
      </button>
      <button class="border border-[#343235] text-[#616161] font-medium rounded-full px-4">
        {date}
      </button>
    </div>
  </div>
</div>