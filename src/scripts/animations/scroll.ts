import { ScrollByHelper } from "../helpers"

export class Scroll {
  static on = (
    navbarLinks: NodeListOf<HTMLLinkElement>,
    logo: NodeListOf<HTMLLinkElement>,
    menu: HTMLDivElement,
    button: HTMLDivElement
  ) => {

    logo.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault()
        const luisinhoDev = document.querySelector('#luisinhodev') as HTMLHeadingElement
        const sed = luisinhoDev.getBoundingClientRect()
        ScrollByHelper.go(sed)
      })
    })


    navbarLinks.forEach((item) => {
      item.addEventListener('click', () => {
        // close menu, button remove active
        if (menu.classList.contains('menu-active')) {
          menu.classList.remove('menu-active')
          button.classList.remove('burgger--active')
        }

        const id = item.getAttribute('data-href')
        const section = document.querySelector(`${id}`) as HTMLElement

        const sed = section.getBoundingClientRect()
        ScrollByHelper.go(sed)
      })
    })

    window.addEventListener('scroll', () => {
      const scrollPos = document.documentElement.scrollTop || document.body.scrollTop;
      const header = document.querySelector('.header__menu-logo') as HTMLElement

      scrollPos > 50
        ? header.classList.add('header__menu-logo--active')
        : header.classList.remove('header__menu-logo--active')
    })
  }
}
