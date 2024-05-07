const routes = [
  { path: '/', content: '<h1>Home</h1>' },
  { path: '/about', content: '<h1>About</h1>' },
]

function navigate(path, pushState = true) {
  const route = routes.find((route) => route.path === path)

  document.querySelector('#main').innerHTML = route.content

  if (pushState) {
    history.pushState({}, '', path)
  }
}

window.addEventListener('popstate', () => {
  navigate(window.location.pathname, false)
})

document.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault()
    navigate(link.getAttribute('href'))
  })
})
