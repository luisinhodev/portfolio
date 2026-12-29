export class Card {
  static bgFooter = () => {
    const theme = document.body.getAttribute('data-theme')
    const cards = document.querySelectorAll('.card') as NodeListOf<HTMLElement>

    cards.forEach(card => {
      const img = card.children[1].children[0] as HTMLImageElement
      // const src = img.src
      if (theme === 'dark') {
        setTimeout(() => {
          img.setAttribute('src', '/images/projects/footer-project-dark.png')
        }, 150);
      }
      if (theme === 'light') {
        setTimeout(() => {
          img.setAttribute('src', '/images/projects/footer-project-light.png')
        }, 150);
      }
    })

  }
}
