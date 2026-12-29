const buttons = [...document.querySelectorAll('button')]
const search = document.querySelector('input')
const cards = document.querySelectorAll('.card')
function filter() {
  const params = new URLSearchParams(location.search)
  const type = params.get('type') || 'All'
  const query = params.get('q') || ''
  search.value = query
  buttons.forEach(b => b.setAttribute('aria-pressed', b.textContent === type))
  let count = 0
  for (const card of cards) {
    card.hidden = (type !== 'All' && !card.dataset.type.includes(type)) ||
      !card.textContent.toLowerCase().includes(query.trim().toLowerCase())
    if (!card.hidden) count++
  }
  document.querySelector('sup').textContent = count
  document.querySelector('[role=status]').hidden = count > 0
}
function update(type) {
  const url = new URL(location.href)
  if (type) url.searchParams.set('type', type)
  url.searchParams.set('q', search.value)
  history.replaceState(null, '', url)
  filter()
}
buttons.forEach(b => b.onclick = () => update(b.textContent))
search.oninput = () => update()
filter()
