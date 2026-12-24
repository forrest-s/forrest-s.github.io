<script>
  import { fly } from "svelte/transition";
  import Icon from "$lib/components/Icon.svelte";
  import ContactButton from "./subcomponents/ContactButton.svelte";
  import {base} from '$app/paths'
  export let closeMenu;

  
</script>

<!-- svelte-ignore a11y-click-events-have-key-events -->
<ul
  transition:fly={{ y: -10 }}
  class="popup-menu bg-primaryColor text-accentColor relative w-full sm:w-1/2 flex flex-col gap-2 justify-center items-center transition-all py-6 rounded-md drop-shadow-xl"
>
  <li class="py-4" on:click={closeMenu}>
    <a href="{base}/#top" class="nav-link font-medium text-xl">Home</a>
  </li>
  <li class="py-4" on:click={closeMenu}>
    <a href="{base}/#section1" class="nav-link font-medium text-xl">About</a>
  </li>
  <li class="py-4" on:click={closeMenu}>
    <a href="{base}/#section3" class="nav-link font-medium text-xl">Knowledge</a>
  </li>
  <li class="py-4" on:click={closeMenu}>
    <a href="{base}/#section4" class="nav-link font-medium text-xl">Projects</a>
  </li>
  <li class="py-4">
    <a href="{base}/resume.html" data-sveltekit-reload class="nav-link font-medium text-xl">Resume</a>
  </li>
  <ContactButton {closeMenu} />
  <div on:click={closeMenu} class="icon-btn cursor-pointer absolute top-2 right-2 z-50">
    <Icon icon="close" class="text-backgroundColor text-4xl font-bold z-50" />
  </div>
</ul>
