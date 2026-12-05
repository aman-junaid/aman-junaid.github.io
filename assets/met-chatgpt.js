(() => {
  if (!navigator.clipboard?.writeText) return;

  document.querySelectorAll('.chatgpt-copy').forEach(button => {
    const status = button.nextElementSibling;
    const prompt = button.previousElementSibling.textContent.trim();
    button.hidden = false;
    button.addEventListener('click', async () => {
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(prompt);
        status.textContent = 'Prompt copied.';
      } catch {
        status.textContent = 'Select the prompt text to copy it manually.';
      }
    });
  });
})();
