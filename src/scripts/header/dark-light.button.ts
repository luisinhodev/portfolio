import { Card } from "../projects"
import { Logo } from "./logo"

export class DarkLightButton {
  private body = document.body
  private html = document.children[0] as HTMLElement

  constructor(
    private readonly element: HTMLButtonElement
  ) {
    this.setupTheme()
  }

  private setAttribute = () => {
    const value = this.body.getAttribute('data-theme') || 'dark'

    // NOTE: si tiene el attribute data-theme
    this.body.style.transition = 'all .4s ease'
    if (value === 'dark') {
      this.body.setAttribute('data-theme', 'light')
      this.html.style.scrollbarColor = '#959b9b #d0d2d0'

      localStorage.setItem('theme', 'light')
      this.element.classList.add('dark-light__button--active')
    }

    if (value === 'light') {
      this.body.setAttribute('data-theme', 'dark')
      this.html.style.scrollbarColor = '#656868 #262829'
      localStorage.setItem('theme', 'dark')
      this.element.classList.remove('dark-light__button--active')
    }

    Card.bgFooter()
    Logo.darkLight()

    setTimeout(() => {
      this.body.removeAttribute('style')
    }, 700)
  }

  private setupTheme = () => {
    const theme = localStorage.getItem('theme') ?? 'dark'
    // console.log(theme)

    if(theme === 'dark') {
      this.element.classList.remove('dark-light__button--active')
      this.html.style.scrollbarColor = '#656868 #262829'
    }
    if (theme === 'light') {
      this.element.classList.add('dark-light__button--active')
      this.html.style.scrollbarColor = '#959b9b #d0d2d0'
    }

    this.body.setAttribute('data-theme', theme)
    this.element.addEventListener('click',  this.setAttribute)
  }
}
