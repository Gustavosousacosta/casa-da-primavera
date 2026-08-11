document.getElementById('copyPix')?.addEventListener('click', async () => {
  const key = document.getElementById('pixKey').textContent.trim();
  try {
    await navigator.clipboard.writeText(key);
    const btn = document.getElementById('copyPix');
    const old = btn.textContent;
    btn.textContent = 'Copiado!';
    setTimeout(() => btn.textContent = old, 1800);
  } catch (e) {
    alert('Chave Pix: ' + key);
  }
});
