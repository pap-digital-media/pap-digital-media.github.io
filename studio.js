const $ = selector => document.querySelector(selector)
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
for (const row of document.querySelectorAll('[data-image]')) {
 row.onclick = () => {
  $('.projectlist [aria-pressed=true]').setAttribute('aria-pressed','false')
  row.setAttribute('aria-pressed','true')
  $('#preview').src = row.dataset.image
  $('#preview').alt = row.textContent + ' website preview'
  $('#category').textContent = row.dataset.category
  $('#visit').href = row.dataset.url
  $('#visit').textContent = 'Visit ' + row.textContent + ' ↗'
  if (!reduced.matches) $('#preview').animate([{opacity:.3},{opacity:1}],350)
 }
}
$('#expand').onclick = () => {
 $('dialog img').src = $('#preview').src
 $('dialog img').alt = $('#preview').alt
 $('dialog').showModal()
}
$('#close').onclick = () => $('dialog').close()
$('#device').onclick = event => {
 const mobile = $('.sample').classList.toggle('mobile')
 event.target.setAttribute('aria-pressed',String(mobile))
 event.target.textContent = mobile ? 'Switch to desktop' : 'Switch to mobile'
}
for (const link of document.querySelectorAll('[data-choice]')) {
 link.onclick = () => $('select').value = link.dataset.choice
}
$('form').onsubmit = event => {
 event.preventDefault()
 const data = new FormData(event.target)
 location.href = 'https://wa.me/918928176850?text=' + encodeURIComponent('Hi PAP Digital Media, I’m '+data.get('client')+'. I’m interested in '+data.get('service')+'.\n'+data.get('details'))
}
if (!reduced.matches && matchMedia('(pointer:fine)').matches) {
 $('.hero').onpointermove = e => $('.sculpt').style.setProperty('--ry',(-40+24*e.clientX/innerWidth)+'deg')
}
