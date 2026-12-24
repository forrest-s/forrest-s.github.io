<script>
  import { browser } from "$app/environment";

  // Styles
  import "$lib/styles/app.css";
  import "@fontsource/barlow/600.css";
  import "@fontsource/barlow/400.css";
  import "@fontsource/barlow/700.css";
  import "@fontsource/barlow/900.css";
  import "@fontsource/fraunces/900.css";
  import "@fontsource/fraunces/700.css";

  // components
  import Navbar from "$lib/components/Navbar.svelte";
  import FloatingMenu from "../lib/components/FloatingMenu.svelte";
  import ContactForm from "$lib/components/ContactForm.svelte";
  import FooterPhotos from "$lib/components/FooterPhotos.svelte";
  import Icon from "$lib/components/Icon.svelte";

  let topNavIsActive = false;
  let floatingNavIsActive = false;
  let scrollable = true;
  let width;

  // Reactive variables
  $: if (browser) document.body.classList.toggle("noscroll", !scrollable);

  // Handlers
  const handleMenu = (menu) => {
    // Which menu is active?
    if (menu === "top") topNavIsActive = !topNavIsActive;
    if (menu === "floating") floatingNavIsActive = !floatingNavIsActive;

    if (topNavIsActive === true || floatingNavIsActive === true) {
      scrollable = false;
    }
  };

  const closeMenu = () => {
    topNavIsActive = false;
    floatingNavIsActive = false;
    scrollable = true;
  };
</script>

<svelte:window bind:innerWidth={width} />

<Navbar {topNavIsActive} {closeMenu} {handleMenu} />
<div class="relative flex items-center">
  <FloatingMenu {handleMenu} {floatingNavIsActive} {closeMenu} />
</div>
<main class:blur={floatingNavIsActive || topNavIsActive}>
  <slot {topNavIsActive} />
</main>
<footer id='footer' class="relative isolate bg-shadowColor p-2 py-16 md:py-24 flex flex-col md:flex-row gap-8 justify-around items-center">
  <FooterPhotos />
  <section>
    <div class="ml-6 mr-6 mb-2 text-accentColor font-black text-2xl md:text-4xl tracking-wide text-center">
      Forrest S
    </div>
    <ul class="flex justify-center items-center gap-6">
      <li><a href="https://www.linkedin.com/in/yulerik-sorensen" target="_blank" rel="noreferrer" aria-label="LinkedIn" class="icon-btn inline-block"><Icon icon="linkedin" class={`text-accentColor text-4xl`} /></a></li>
      <li><a href="https://www.github.com/forrest-s" target="_blank" rel="noreferrer" aria-label="GitHub" class="icon-btn inline-block"><Icon icon="github" class={`text-accentColor text-4xl`} /></a></li>
    </ul>
  </section>
  <ContactForm />
</footer>