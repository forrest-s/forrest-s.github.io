<script>
  // Decoration only: four forest photos behind the footer, darkened so the text stays readable.
  // Ordered from lightest to darkest.
  const photos = [
    'https://images.unsplash.com/photo-1673560199041-21c35ef9dac1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    'https://images.unsplash.com/photo-1673412425052-054cac55e735?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHx0b3BpYy1mZWVkfDY1fDZzTVZqVExTa2VRfHxlbnwwfHx8fA%3D%3D&auto=format&fit=crop&w=600&q=60',
    'https://images.unsplash.com/photo-1673766791276-5f46fd720021?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=885&q=80',
    'https://images.unsplash.com/photo-1672738575910-821e3289f334?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80',
  ];
</script>

<div class="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
  <div class="grid h-full grid-cols-2 grid-rows-2 md:grid-cols-4 md:grid-rows-1">
    {#each photos as photo}
      <img src={photo} alt="" loading="lazy" class="h-full w-full min-h-0 object-cover" />
    {/each}
  </div>
  <div class="absolute inset-0 bg-shadowColor/75" />
</div>
