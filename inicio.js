// No celular, o download do Android vem primeiro.
{
  const cta = document.getElementById('cta')
  if (/Android/i.test(navigator.userAgent)) {
    const [linux, android] = cta.children
    linux.classList.add('alt')
    android.classList.remove('alt')
    cta.prepend(android)
  }
}

// A nota e a conversa: o item escolhido marca o trecho de onde saiu.
{
  const board = document.querySelector('.board')
  const items = [...board.querySelectorAll('button')]
  const marks = [...board.querySelectorAll('mark')]
  // na tela estreita a conversa fica fora da vista: o trecho aparece também embaixo do item
  for (const b of items) {
    const quote = document.createElement('q')
    quote.textContent = marks.filter((m) => m.dataset.k === b.dataset.k).map((m) => m.textContent).join(' ')
    b.querySelector('span').append(quote)
  }
  const pick = (k) => {
    for (const e of [...items, ...marks]) e.classList.toggle('on', e.dataset.k === k)
    for (const b of items) b.setAttribute('aria-pressed', String(b.dataset.k === k))
  }
  let at = 0
  let timer = 0
  const stop = () => {
    clearInterval(timer)
    timer = -1
  }
  for (const b of items) {
    const choose = () => (stop(), pick(b.dataset.k))
    b.addEventListener('click', choose)
    b.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && choose())
    b.addEventListener('focus', () => b.matches(':focus-visible') && choose())
  }
  pick(items[0].dataset.k)
  // passa pelos itens sozinha enquanto está na tela, até alguém escolher (só onde a altura não muda com isso)
  if (matchMedia('(min-width: 861px) and (prefers-reduced-motion: no-preference)').matches)
    new IntersectionObserver(([e]) => {
      if (timer === -1) return
      clearInterval(timer)
      timer = e.isIntersecting ? setInterval(() => pick(items[(at = (at + 1) % items.length)].dataset.k), 2600) : 0
    }, { threshold: 0.4 }).observe(board)
}

{
  const copy = document.getElementById('copy')
  const cmd = document.getElementById('cmd')
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(cmd.textContent)
      copy.textContent = 'Copiado'
      setTimeout(() => (copy.textContent = 'Copiar'), 2000)
    } catch {
      getSelection().selectAllChildren(cmd) // sem permissão: deixa selecionado para copiar à mão
    }
  })
}
