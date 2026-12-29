export class Logo {
  static darkLight = () => {
    const theme = document.body.getAttribute('data-theme')
    const logoImg = document.querySelectorAll('#logo-img') as NodeListOf<HTMLImageElement>

    logoImg.forEach(img => {
      if (theme === 'dark') {
        img.setAttribute('src', '/images/logo-dark.png')
      }

      if (theme === 'light') {
        img.setAttribute('src', '/images/logo-light.png')
      }
    })

  }
}
