// The print button of a workout plan. The pictures below the fold load when they are scrolled to, so they are
// asked for first: a sheet printed without them has empty boxes.
document.querySelectorAll('.plan-print').forEach((button) => {
  button.hidden = false;
  button.addEventListener('click', async () => {
    const pictures = [...document.querySelectorAll('.cards.pics img')];
    for (const img of pictures) img.loading = 'eager';
    const late = new Promise((go) => setTimeout(go, 4000));
    await Promise.race([Promise.allSettled(pictures.map((img) => img.decode())), late]);
    window.print();
  });
});
