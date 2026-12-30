(() => {
  const picker = document.querySelector('.language')
  if (!picker) return
  document.addEventListener('click', event => {
    if (picker.open && !picker.contains(event.target)) picker.open = false
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false
      picker.querySelector('summary').focus()
    }
  })
  picker.addEventListener('toggle', () => {
    if (!picker.open) return
    const link = picker.querySelector('[aria-current="page"]')
    if (link) link.parentElement.scrollTop = Math.max(0, link.offsetTop - 72)
  })
})()
