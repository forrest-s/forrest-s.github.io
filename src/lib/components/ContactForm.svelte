<script>
  const endpoint = 'https://formspree.io/f/xrgvbvqr';

  let name = '';
  let email = '';
  let message = '';
  let status = 'idle'; // idle, sending, sent or failed

  // Sends in the background so visitors stay on the page. Without JavaScript,
  // the form still works and Formspree shows its own confirmation page.
  const send = async (event) => {
    const form = event.currentTarget;
    status = 'sending';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error(`Formspree returned ${response.status}`);

      name = email = message = '';
      status = 'sent';
    } catch (error) {
      console.error(error);
      status = 'failed'; // what they typed stays in the form
    }
  };
</script>

<form
  class="flex flex-col p-4 rounded gap-1 text-accentColor bg-primaryColor md:max-w-md"
  action={endpoint}
  method="POST"
  accept-charset="utf-8"
  name="simple-contact-form"
  on:submit|preventDefault={send}
>
  <p>Feel free to contact me for any inquiries or opportunities.</p>
  <label for="full-name" class="text-secondaryColor">Name</label>
  <input id="full-name" name="name" type="text" autocomplete="name" required class="bg-primaryColor border-b-2 border-black" bind:value={name} />
  <label for="email-address" class="text-secondaryColor">E-mail</label>
  <input id="email-address" name="email" type="email" autocomplete="email" required class="bg-primaryColor border-b-2 border-black" bind:value={email} />
  <label for="message" class="text-secondaryColor">Message</label>
  <textarea id="message" name="message" rows="4" required class="bg-primaryColor border-2 border-black rounded" bind:value={message} />
  <input type="hidden" name="subject" value={name ? `Portfolio message from ${name}` : 'Portfolio message'} />
  <!-- Hidden from people. Bots fill it in, and Formspree ignores those messages. -->
  <input type="text" name="_gotcha" class="hidden" tabindex="-1" autocomplete="off" aria-hidden="true" />
  <button
    type="submit"
    disabled={status === 'sending'}
    class="bg-shadowColor rounded p-1 text-center w-3/4 text-accentColor self-center mt-2 hover:bg-tertiaryColor hover:text-shadowColor font-semibold disabled:opacity-60"
  >
    {status === 'sending' ? 'Sending...' : 'Submit'}
  </button>
  <p role="status" class="text-center font-semibold min-h-[1.75rem] mt-1">
    {#if status === 'sent'}
      Message sent. Thanks for reaching out!
    {:else if status === 'failed'}
      Your message didn't send. Please try again or
      <a class="underline" href="mailto:yulerik.sorensen@gmail.com">email me directly</a>.
    {/if}
  </p>
</form>
